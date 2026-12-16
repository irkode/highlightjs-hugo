/**
 * Search dialog for Hugo's native search.
 *
 * Opened by the header button: a panel on the right side of the visible main area.
 * The search client is loaded on first open.
 *
 * Expects markup rendered by layouts/baseof.html:
 *
 *   <button id="search-toggle">
 *   <dialog id="search-dialog">
 *      <input id="search-input" data-search-client="/_search/client.js">
 *      <p id="search-summary"></p>
 *      <ul id="search-results"></ul>
 *   </dialog>
 *
 * plus .site-header, .site-main and .site-footer to place the dialog.
 */
function initSearch() {
   const dialog = document.getElementById("search-dialog");
   const toggle = document.getElementById("search-toggle");
   const input = document.getElementById("search-input");
   const summary = document.getElementById("search-summary");
   const list = document.getElementById("search-results");
   const header = document.querySelector(".site-header");
   const main = document.querySelector(".site-main");
   const footer = document.querySelector(".site-footer");

   if (!dialog || !toggle || !input || !summary || !list || !header || !main || !footer) return;

   const SEARCH_DELAY_MS = 200; // wait for a typing pause before searching
   const RESULT_LIMIT = 20;

   let clientPromise;
   const getClient = () => {
      if (!clientPromise) {
         clientPromise = import(input.dataset.searchClient)
            .then(async ({ createSearch }) => {
               const client = createSearch();
               await client.init();
               return client;
            })
            .catch((err) => {
               clientPromise = undefined; // allow a retry on the next search
               throw err;
            });
      }
      return clientPromise;
   };

   // align the dialog with the visible part of main (between sticky header and footer)
   // and with its right edge; CSS sets the width as a share of main's width
   const place = () => {
      const view = document.documentElement;
      const mainRect = main.getBoundingClientRect();
      const top = Math.max(header.getBoundingClientRect().bottom, mainRect.top);
      const bottom = Math.max(top, Math.min(footer.getBoundingClientRect().top, mainRect.bottom));
      dialog.style.setProperty("--search-top", `${top}px`);
      dialog.style.setProperty("--search-bottom", `${view.clientHeight - bottom}px`);
      dialog.style.setProperty("--search-right", `${view.clientWidth - mainRect.right}px`);
      dialog.style.setProperty("--search-main-width", `${mainRect.width}px`);
      // unitless (px), same width as media queries use; CSS computes the share of main from it
      dialog.style.setProperty("--search-view-width", `${window.innerWidth}`);
   };

   const element = (tag, className, text) => {
      const el = document.createElement(tag);
      if (className) el.className = className;
      if (text) el.textContent = text;
      return el;
   };

   const resultItem = (result) => {
      const li = element("li");
      // last crumb is the result title itself
      const path = result.hierarchy.slice(0, -1).join(" > ");
      if (path) li.append(element("div", "search-path", path));
      const link = element("a", "", result.title);
      link.href = result.url;
      li.append(link);
      if (result.snippet) li.append(element("p", "", result.snippet));
      return li;
   };

   const summaryText = (query, total, shown) => {
      if (!total) return `No results for "${query}"`;
      const text = `${total} result${total === 1 ? "" : "s"} for "${query}"`;
      return total > shown ? `${text} (first ${shown} shown)` : text;
   };

   const show = (text, items = []) => {
      summary.textContent = text;
      list.replaceChildren(...items);
   };

   let latestQuery = 0;
   const render = async () => {
      const query = input.value.trim();
      const queryId = ++latestQuery;
      if (!query) {
         show("");
         return;
      }
      try {
         const client = await getClient();
         const { total, results } = await client.search(query, { limit: RESULT_LIMIT });
         if (queryId !== latestQuery) return; // a newer query is running
         show(summaryText(query, total, results.length), results.map(resultItem));
      } catch (err) {
         console.error("search failed:", err);
         if (queryId === latestQuery) show("Search is not available");
      }
   };

   toggle.addEventListener("click", () => {
      place();
      dialog.showModal();
      getClient().catch(() => {}); // preload the index; errors are shown on search
   });

   window.addEventListener("resize", () => {
      if (dialog.open) place();
   });

   // the panel fills the dialog, so a click on the dialog itself hits the backdrop
   dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
   });

   // close on result click, needed for links to an anchor on the current page
   list.addEventListener("click", (e) => {
      if (e.target.closest("a")) dialog.close();
   });

   let timer;
   input.addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(render, SEARCH_DELAY_MS);
   });
}

initSearch();

+++
Description = "Discourse theme components that wrap the highlight.js Go and Hugo grammars for correct template highlighting in Discourse forums."
Title = "Discourse Theme Components"
+++

Wrapped [highlight.js grammars](/highlightjs) in _Discourse theme components_.

```hugo-html {style="colorful"}
{{ printf "discourse Hello %s -> %s" $World .}}
{{- /*  printf "ONE second line */ -}}
<div class="help"/>
{{ range $k, $v := hugo.Generator $ $.Method -}}
{{ site.Language.Label }}
{{ hugo.Sites.Pages }}
```

You don't have to be that colorful. Have a look at the [Discourse Example](/discourse/examples) and
[Hugo examples](/hugo/examples) to see how it could look like.

## Download

Packages can be downloaded from:
[Releases](https://github.com/irkode/highlightjs-hugo/releases/latest).

- Discourse theme components
  [highlightjs-hugo-discourse.zip](https://github.com/irkode/highlightjs-hugo/releases/latest/download/highlightjs-hugo-discourse.zip)

   The archive contains all four theme components -- packed ready for import into discourse.

## Usage

- you must have highlight.js configured in your Instance (should be default)
- Download
  [highlightjs-hugo-discourse.zip](https://github.com/irkode/highlightjs-hugo/releases/latest/download/highlightjs-hugo-discourse.zip)
- Extract to the downloaded archive to a folder of your choice. After extraction the folder contains
  the ready-to-import theme component archives -- also zip files. Commonly you want
  `discourse-hugo-html.zip`
- login as admin to discourse and create a new theme component.
   - import the archive from filesystem

   or
   - extract it and copy the content of the contained `theme-initializer.gjs` to the JS section of
     your new _Theme component_.

- don't forget to add the language `hugo-html` to your _Posting → Highlighted Languages_ setting.
  [http://localhost:3000/admin/site_settings/category/posting?filter=highlighted_languages]

Standard styles should already be active in your instance. To take advantage of the special scopes
(eg _template variables or _context_ have a look at
[CSS class reference](/highlightjs/css-class-reference). Add these to

- your standard CSS
- the just created theme component
- to a dedicated component just for styling.

Even without you will gain immediate effect of proper highlighted templates.

## Support

Use the [issue tracker](https://github.com/irkode/highlightjs-hugo/issues) for feedback, issues,
ideas...

## Discourse Test Environment

For visual Testing of the Theme component setup and highlighting result we use WSL2 and Docker
Desktop. Read more in [Discourse Development Environment][discourse-dev]

## References:

- [Discourse API mentioned here](https://meta.discourse.org/t/install-a-new-language-for-highlight-js-via-a-theme-component/292480).
- [add language using theme component](https://meta.discourse.org/t/install-a-new-language-for-highlight-js-via-a-theme-component/292480)

+++
title = "highlight.js Grammars"
description = "highlight.js grammars for Go and Hugo templates (HTML and text), with full keyword and built-in coverage, extra token scopes, and a prebuilt browser bundle."
+++

<!--more-->

Highlight _HuGo_ templates using highlight.js with additional styles for _HuGo_ specific tokens.

```hugo-html {style="colorful"}
{{ printf "Autodetect Hello %s -> %s" $World .}}
{{- /*  printf "ONE second line */ -}}
<div class="help"/>
{{ range $k, $v := hugo.Generator $ $.Method -}}
{{ site.Language.Label }}
{{ hugo.Sites.Pages }}
```

You don't have to be that colorful. If you have a working setup, just add new scopes you want. Have
a look at the [Discourse examples](/discourse/examples) and [Hugo examples](/hugo/examples) to see
how it could look like.

Even without the new scopes you will immediate gain proper highlighted HuGo templates.

## Requirements

The modules need highlight.js v11.11.1 and are tested to work with v11.11.2.

## Usage

Include the `highlight.js` library in your webpage or Node app, then load this module.

> Replace LANGUAGE with the language name of the grammar you want to use.

### Static website or simple usage

Load the module after loading `highlight.js`.

```html
<script type="text/javascript" src="/path/to/highlight.min.js"></script>
<script type="text/javascript" src="/path/to/LANGUAGE.min.js"></script>
<script type="text/javascript">
   hljs.highlightAll();
</script>
```

### Using a CDN

No CDN published version.

### With Node or another build system

> There's no official node packages. But guess you can combine a node installation and our plugins.
> Have a look at the highlight.js source assets. Maybe these work for you. No complete setup
> instructions here for Node, Webpack, Rollup or Browserify.

Here's an example for a simple node script:

```javascript
global.hljs = require("highlight.js");
require("./extra/LANGUAGE/dist/LANGUAGE.min.js");
hljs.highlightAll();
```

## Example

Enclose your code in `<pre><code>` tags and at best set the language with `class="LANGUAGE"`. You
may want to check out the [word on auto detection](/highlightjs/autodetect)

```html
<pre><code class="hugho-html">
<title>{{ `{{.Title}}` }}</title>
</code></pre>
```

## Extended use cases

- [Use on Discourse](/discourse)
- [Use with Hugo](/hugo)

## Download

Packages can be downloaded from:
[Releases](https://github.com/irkode/highlightjs-hugo/releases/latest).

- Ready to use javascript grammars and prebuild highlightjs browser engines for Go and Hugo
  [highlightjs-hugo-jsmodules.zip](https://github.com/irkode/highlightjs-hugo/releases/latest/download/highlightjs-hugo-js-modules.zip)
- All Grammar sources to build your own custom Highlight.ja browser engine:
  [highlightjs-hugo-extra-src.zip](https://github.com/irkode/highlightjs-hugo/releases/latest/download/highlightjs-hugo-extra-src.zip)

## Custom highlight.js build

The modules works with the standard highlight.js extra build system. Extract a source archive to
`highlight.js/extra`. For details on building consult the
[highlight.js documentation](https://highlightjs.readthedocs.io/en/latest/index.html).

### Keyword and Grammar library - h4h-lib

The shared library containing grammar and keyword definitions. Make sure it's also in the _extra_
folder.

This one is created based on Hugo's (or Go) keywords and contains the _token, regex_ part for the
languages. It will be regularly updated, to contain the latest keywords.

With this one referenced from outside the grammar a custom highlight.js build will pack it only once
to the core. Saves around 10kB uncompressed in the final engine if both _hugo-text_ and _hugo-html_
are imported.

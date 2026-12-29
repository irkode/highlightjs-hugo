<!-- this README is generated with hugen/github -->
<div>
<img align="left" src="highlightjs-hugo-96x96.png" style="width:96px;"/>
<aside style="flex:1; padding-left:12px;">
<h1>Advanced syntax highlighting for HuGo templates<br/></h1>
</aside>
</div>
<p><img align="center" src="highlightjs-hugo.png"></p>

Did you ever wonder why hugo templates get random highlighting in [Hugo’s Discourse Forum](https://discourse.gohugo.io/)?

This is due to the use of [highlight.js](https://highlightjs.org/), which does not natively support Go or Hugo templates. As a result, automatic language detection selects a best match, leading to incorrect or misleading highlighting.

## Features

### highlight.js Grammars

- Support for:
  
  - Hugo and Go templates
  - Html and Text variants
- Full coverage of:
  
  - Template keywords
  - Built-in functions
  - Aliases
- Improved automatic language detection (see [A word on Auto detection](https://irkode.github.io/highlightjs-hugo/highlightjs/autodetect))
- Advanced highlighting scopes
- Prebuilt **browser bundle** for immediate use

### Discourse Integration

- Theme components built on the provided grammars
- Enables proper syntax highlighting in Discourse environments

## Download

Packages can be downloaded from: [Releases](https://github.com/irkode/highlightjs-hugo/releases/latest).

- Discourse theme Components: [highlightjs-hugo-discourse.zip](https://github.com/irkode/highlightjs-hugo/releases/latest/download/highlightjs-hugo-discourse.zip)
- highlight.js extra sources to build your own: [highlightjs-hugo-extra-src.zip](https://github.com/irkode/highlightjs-hugo/releases/latest/download/highlightjs-hugo-extra-src.zip)
- Ready to use Browser Javascripts: [highlightjs-hugo-js-modules.zip](https://github.com/irkode/highlightjs-hugo/releases/latest/download/highlightjs-hugo-js-modules.zip)
- repository sources - GitHub release standard assets

As of now we do not publish anything to a CDN.

## Documentation

Downloaded artifacts contain their own `README.md` with instructions.

For more details and examples visit the [Project Documentation Site](https://irkode.github.io/highlightjs-hugo/)

## Build from Source

Build scripts are included to generate all artifacts. These scripts are tailored to the project’s internal workflow and environment and not intended as a general-purpose build system.

Development Environment is a Windows 11 Professional with a recent *Powershell Core* installation.

- Components we use and provide manually
  
  - Powershell Core
  - Hugo ≥ v0.173.1
  - Go ≥ 1.27.3
  - Node 22.22.3 (last known version that works on windows with highlight.js)
  - Node 26 (for dev scripts)
  - fnm - we switch node versions for highlight.js build
- Components automatically pulled by the build script
  
  - highlight.js 11.11.1 (as a clone)
  - hugoDocs (as a hugo module)
- Build all
  
  ```text
  git clone https://github.com/irkode/highlightjs-hugo/ highlightjs-hugo
  Set-Location highlightjs-hugo
  .\build.ps1 -Verbose
  ```
- Build results are in `/release`.

### Notes

- Scripts are optimized for the current development setup
- Custom highlight.js builds should use standard Node/npm tooling after module generation

## Support

Feedback, issues, and ideas are welcome. Please post these to the [Project Issue Tracker](https://github.com/irkode/highlightjs-hugo/issues/)

## Hugo as a Generator

Hugo is used as a general-purpose generation engine to:

- Extract functions and aliases from hugoDocs
- Generate keyword tables
- Build grammar modules and JavaScript libraries
- Generate tests
- Create Discourse plugins
- Produce documentation and README files

Take it as a nifty but hacky showcase to use Hugo as a generic templating and publishing engine – extended beyond static WEB web sites.

If you want to dig in, here’s the source: [Hugen generator](https://github.com/irkode/highlightjs-hugo/tree/main/hugen)

## License

- Code: MIT License (see [License](/LICENSE))
- Assets (logos, images, etc.): © 2026 Irkode (not MIT licensed)

Licenses for foreign assets may be different:

- highlight.js icon: © 2006, Ivan Sagalaev. (BSD-Clause-3)
- Hugo *borrowed* styles: © Hugo Authors (Apache-2.0)

## Author

- Irkode [irkode@rikode.de](mailto:irkode@rikode.de)

## References

- [Project GitHub Repository](https://github.com/irkode/highlightjs-hugo/)
- [Project Issue Tracker](https://github.com/irkode/highlightjs-hugo/issues/)
- [Project Documentation Site](https://irkode.github.io/highlightjs-hugo/)
- [highlight.js Homepage](https://highlightjs.org/)
- [Hugen generator](https://github.com/irkode/highlightjs-hugo/tree/main/hugen)
- [Hugo Homepage](https://gohugo.io/)
- [Hugo Discourse Forum](https://discourse.gohugo.io/)
```sh

NODE_OPTIONS= node bash/hardlink/hardlink.ts hardlink.md --gitignore .gitignore
NODE_OPTIONS= node bash/hardlink/hardlink.ts --help

```

Also available as `xx hardlink`, it is part of `xx build`, and the GitHub Pages pipeline (.github/workflows/pages.yml) runs it before the release.

Arrows (spaces around the arrow are required):

- SOURCE `->`|`~>`|`~~>` TARGET
- where SOURCE|TARGET can be ./test/log || "./test/log" || [whatever](./test/my file.log)
- `->` hardlink (files only)
- `~>` relative symlink (file or directory)
- `~~>` absolute symlink (file or directory)
- directories have to end with / in SOURCE

<!-- prettier-ignore-start -->
noprettier/ace/ace-builds-1.43.4/ ~> cdn/ace
<!-- prettier-ignore-end -->

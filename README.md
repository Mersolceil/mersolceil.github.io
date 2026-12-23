# Mersolceil · Personal website

My computer science learning notes and engineering projects, with a focus on AI infrastructure, GPU systems, backend and agent engineering.

**Website:** https://mersolceil.top/ (also available on [GitHub Pages](https://mersolceil.github.io/)).

## Local preview

No package install or build is required. Open `index.html` or run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

The repository contains 31 selected technical notes and the static public edition of my knowledge base, not my entire Obsidian vault. Notes are learning records rather than guarantees of tested production behavior. AI was used to assist with site implementation, note curation, editing and formatting. Third-party learning materials are referenced where appropriate; course archives and internal study records are not included.

Design inspiration: [Joye Blog](https://www.joyehuang.me/) and [纳米AI's learning map](https://namiai.tech/map/). The site uses locally hosted assets and a browser-side search index. It can be served directly by GitHub Pages or another static host.

## Interactive terminal

The homepage includes a client-side, read-only virtual shell. Try `help`, `ls /notes`, `cd /notes/ai-infra`, `cat online-softmax`, `open moe`, or `search CUDA`. It supports directory navigation, command history, tab completion and keyboard shortcuts. It does not execute operating-system commands or access local devices or private notes. The shell implementation is independently written, inspired by Joye Blog's interaction design.

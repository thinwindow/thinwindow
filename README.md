# ThinWindow: directory edition

Spend fewer tokens by reading less.

This is the edition of ThinWindow in the Claude plugin directory. It holds
only instructions for Claude:

- **The `thinwindow` skill.** Claude locates before it reads, reads line
  ranges instead of whole files, skips re-reads and caps command output.
  Claude loads it in coding tasks that read files or run commands.
- **`/thinwindow:brief`.** Before you step away, Claude writes a five-line
  handoff of the session while its cache is still warm. Paste it into a fresh
  session to continue there.

It has no hooks, no scripts and no network code, and it reads nothing on its
own.

## The full plugin

The full ThinWindow adds hooks that cut oversized reads, searches and
listings before they reach the context, keep a brief of each session for
`/thinwindow:resume`, and warn before a large session re-writes an expired
prompt cache. It installs from its repository, in Claude Code:

```
/plugin marketplace add thinwindow/thinwindow
/plugin install thinwindow@thinwindow
```

Source, documentation and issues: https://github.com/thinwindow/thinwindow

## License

MIT. See [LICENSE](LICENSE).

---
name: report
description: See where your Claude Code sessions' context cost went, from the transcripts in the folder you name (/thinwindow:report <folder>). Aggregate numbers only. Add --json for a short summary you can choose to share.
disable-model-invocation: true
metadata:
  internal: true
---

Run this command with the Bash tool. It prints ThinWindow's report, computed
locally from the transcripts in the folder the user named:

```bash
node "${CLAUDE_PLUGIN_ROOT}/skills/thinwindow/scripts/thinwindow-report.mjs" $ARGUMENTS
```

Show its output to the user exactly as printed, in a code block (a `json` block
if it is JSON), and add nothing else. If it is the usage because no folder was
given, the user names the folder: don't pick one yourself.

To keep the numbers out of the conversation, the user can run it themselves:
`! node "${CLAUDE_PLUGIN_ROOT}/skills/thinwindow/scripts/thinwindow-report.mjs" <folder>`

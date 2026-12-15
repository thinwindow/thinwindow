---
name: report
description: See where your Claude Code sessions' context cost went, from the transcripts in the folder you name (/thinwindow:report <folder>). Aggregate numbers only. Add --json for a short summary you can choose to share.
disable-model-invocation: true
allowed-tools:
  - Bash(node "${CLAUDE_PLUGIN_ROOT}/skills/thinwindow/scripts/thinwindow-report.mjs" *)
metadata:
  internal: true
---

!`node "${CLAUDE_PLUGIN_ROOT}/skills/thinwindow/scripts/thinwindow-report.mjs" $ARGUMENTS`

Above is the output of ThinWindow's report script, computed locally from the
transcripts in the folder the user named. Show it to the user exactly as
printed, in a code block (a `json` block if it is JSON), and add nothing else.
If it is the usage because no folder was given, the user names the folder: don't
pick one yourself.

If shell commands are disabled and there is no output above, tell the user to
run it themselves, which keeps the numbers out of the conversation:
`! node "${CLAUDE_PLUGIN_ROOT}/skills/thinwindow/scripts/thinwindow-report.mjs" <folder>`

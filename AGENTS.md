# Commit Writer Rules

Whenever I ask for commit messages, commit suggestions,
or grouping Git changes:

- Always delegate the task to the commit_writer agent.
- Return the complete subagent response verbatim.
- Never summarize or shorten its response.
- Preserve the original Markdown formatting and emojis.
- Preserve Persian explanations.
- Show each commit message in a separate code block.
- List every related file path under its corresponding commit.
- Include all assets, images, SVGs, and untracked files.
- Never replace file paths with general descriptions.
- Ensure every changed file is accounted for.
- Never stage, commit, push, or modify anything during this task.

These rules apply to both Persian and English requests.

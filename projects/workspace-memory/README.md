# Workspace memory

Open the examples workspace, select **workspace-memory** and move the timeline names divider. Quit Rio and reopen it without a path. Look for the same project, its “Welcome back” title at two seconds, and your divider position.

Switch to a different project and reopen the workspace folder. The new selection should win. Opening this project folder explicitly selects it again. Rio saves these choices in the workspace's ignored `.riocomposer/state.local.json`.

To try inheritance, set `timelineNamesWidth` to 210 in `.riocomposer/settings.json` and 260 in `.riocomposer/settings.local.json`. Double-click the divider to use the personal default. Remove the local override and double-click again to use the shared default.

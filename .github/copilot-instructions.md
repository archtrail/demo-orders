<!-- archtrail:begin -->
## Architecture diagrams

This repository keeps its architecture as diagrams in `docs/architecture` (Mermaid and PlantUML, read by [archtrail](https://github.com/archtrail/archtrail)). Reviewers rely on them, so they must match the code.

When a change adds, removes or rewires a service, a database, a queue, an external system or a dependency between them:

1. Find the diagrams that draw the affected elements: ask the `archtrail` MCP server (`get_element` lists every diagram with its file and line), or search `docs/architecture` for the name.
2. Update those diagrams in the same change. Reuse the exact names other diagrams use: an element links up across diagrams only when its name matches.
3. Check the edited diagrams before committing: the MCP tool `check_diagrams` with the files you changed, or `archtrail validate`. Fix every error, and every warning about a name that looks like a typo of another.
4. When the change follows an architectural decision, add or update a record in `docs/adr`.

Do not change diagrams for refactorings that keep the same services and dependencies.
<!-- archtrail:end -->

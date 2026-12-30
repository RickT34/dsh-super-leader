# Changelog

## 0.8.0

- Target DSH 0.4.0-rc.2 and its Node.js and Schemastery requirements.
- Use scoped tool lookups and listings for the Leader preset and `/leader`. Read Web badges from the new session store.
- Resolve workspace directories through environments and track membership and purpose notes by ID. Preserve unambiguous path-based notes from older ledgers.

## 0.7.0

- Add the `/leader` slash command (`/leader`, `/leader on`, `/leader off`, `/leader status`) so any top-level session—regardless of its agent preset—can enable or disable the 10 Leader orchestration tools (`list_workspaces`, `list_sessions`, `read_session`, `task_status`, `create_workspace`, `dispatch_task`, `answer_approval`, `list_models`, `set_session_model`, `cancel_task`) while keeping all of its own preset tools and persona. `read_memory` and `write_memory` remain exclusive to the Leader preset.
- Apply write-tool approval gates, worker approval routing (with immediate fallback on `/leader off`), and recursion guards consistently to `/leader`-enabled sessions, and inject a concise orchestration guide while enabled.
- Persist per-session `/leader` state through a `superLeaderTools` session projection folded from built-in command and preset events (surviving restarts and forks with no custom event types).
- Add read-only Web UI session indicators: subtle crown marks in the sidebar and hover card distinguishing Leader-preset sessions (filled) from `/leader`-enabled sessions (outlined), plus a **Leader tools** header badge next to the preset label for `/leader`-enabled sessions.

## 0.6.3

- Document the deployment-side `session-query-sqlite` configuration that enables `session_search` and `session_event_search`, the `openAt` choices, the first-search timeout, and recovery when one damaged stored Session blocks the first index build. Code and preset are unchanged.

## 0.6.2

- Add web search/fetch, read-only Session queries, deliverable presentation, todo tracking, and schedule management tools to the Leader preset.

## 0.6.1

- Show `waiting_for_user_answer` separately from approval in `task_status` and `read_session`, and notify the owning Leader when a tracked worker is still waiting for a user answer. The original question channel still owns the answer.
- Instruct workers in initial and follow-up briefs to avoid interrupting the user with question tools, proceed on reasonable in-scope assumptions, and report assumptions, risks, and genuine blockers.

## 0.6.0

- Route pending tool approvals from tracked workers to their owning Leader by default. That Leader can allow the exact request once or reject it using `answer_approval`. This does not change standing permissions or the Leader's own approval rules.
- Batch approval notices per Leader. When the Leader is unavailable or does not answer before the deadline, the original DSH Web or IM flow takes over. The wait defaults to 30 seconds and accepts 5 to 600 whole seconds. Turn off routing or list exact tool names to keep requests in the normal DSH flow.
- Expose pending approvals in `task_status` and `read_session`. Send an approval-ID notice when the original DSH flow still needs a decision, and summarize approvals in completed task reports.
- Log whether the Leader or the native approval chain delivered the decision. Match the log entry to DSH's recorded result by approval ID; the native chain does not expose an individual responder.
- Document standing model routing rules for workers. The Leader applies those rules when choosing a model and reasoning effort for a dispatch.

### Upgrade note

Worker approval routing is enabled by default. Set `workerApprovalMode: off` to keep all worker approvals in DSH's original flow. The obsolete `autoApproveWorkers` setting has no effect.

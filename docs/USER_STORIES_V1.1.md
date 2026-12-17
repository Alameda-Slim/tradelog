
# TradeLog V1.1 — User Stories and Acceptance Criteria

## 1. Document Information

| Field | Details |
|---|---|
| Project | TradeLog |
| Target Version | V1.1 |
| Author | Eduardo Botero |
| Branch | develop/v1.1 |
| Baseline | v1.0.0 |
| Document Version | 1.1 |
| Status | Draft |
| Date | December 17, 2026 |
| Methodology | Given-When-Then (Gherkin) |
| Initial Budget | 0 COP |

## 2. Objective

Define measurable and testable user stories
and acceptance criteria for TradeLog V1.1.

All user stories must be traceable to the
functional requirements documented in
REQUIREMENTS_V1.1.md.

Existing V1.0 functionality must remain
operational unless explicitly modified
by the approved V1.1 requirements.

## 3. Business Rules

### 3.1 Authentication

- Google OAuth is the initial authentication method.
- Supabase Auth manages application sessions.
- No custom passwords are collected.
- No SMS authentication is required.
- Google manages account credential recovery.

### 3.2 Trading Accounts

- Supported account types:
  - Personal Capital
  - Funded
  - Demo
- Account name: 1 to 50 characters after trimming.
- Minimum initial balance: 1 USD.
- Maximum initial balance: 10,000,000 USD.
- Maximum decimal precision: 2.
- Currency: USD.
- Maximum trading accounts per user: 20.
- Account editing is permitted.
- Initial balance modification is permitted.
- Account deletion requires explicit confirmation.
- Confirmed account deletion removes associated trades.
- Each account maintains independent financial statistics.

### 3.3 Trading Journal

- Asset: valid supported trading asset.
- Direction: BUY or SELL.
- Minimum lot size: 0.01.
- Maximum lot size: 1000.
- Minimum profit/loss: -10,000,000 USD.
- Maximum profit/loss: 10,000,000 USD.
- Maximum decimal precision: 2.
- Break-even trades are permitted.
- Scientific notation is not permitted in form inputs.
- Every trade must belong to a valid trading account.
- Validation must also be enforced at the backend.
- Trade creation, editing, and deletion are supported.

### 3.4 Data Security

- Every trading account belongs to one user.
- Users may only access their own trading accounts.
- Users may only access trades associated with
  their own accounts.
- Row Level Security must enforce data isolation.
- Frontend restrictions alone are insufficient.
- Sensitive credentials must not be exposed.
- Privileged database keys must never be
  included in frontend code.

### 3.5 Cost Constraints

- Initial operating budget: 0 COP.
- Free-tier services and open-source tools only.
- Paid services require explicit approval.
- Service usage must respect applicable limits
  and terms of service.

---

## 4. Epic 001 — Authentication

### US-001 — User Registration via Google

- Requirements: FR-001, FR-015
- Priority: High
- Status: Planned

**User Story**

As a new user,
I want to register using my Google account,
so that I can access TradeLog without
creating a separate password.

**Acceptance Criteria**

#### AC-001 — Successful Registration

Given a new user with a valid Google account
When Google authentication succeeds
Then a unique TradeLog user profile is created
And the user gains access to the application.

#### AC-002 — Registration Cancellation

Given a new user on the authentication page
When the user cancels Google authentication
Then the user remains unauthenticated
And no protected data is displayed.

#### AC-003 — Duplicate Profile Prevention

Given an existing registered user
When the user authenticates with the same Google account
Then the existing profile is retrieved
And no duplicate profile is created.

---

### US-002 — User Login via Google

- Requirements: FR-002, FR-018
- Priority: High
- Status: Planned

**User Story**

As a registered user,
I want to sign in using my Google account,
so that I can access my personal trading data.

**Acceptance Criteria**

#### AC-004 — Successful Login

Given a registered user
When Google authentication succeeds
Then a valid application session is established
And the user can access their personal dashboard
Or the account creation screen if no accounts exist.

#### AC-005 — Authentication Failure

Given a user attempting to sign in
When authentication fails
Then protected access is denied
And a clear error message is displayed.

#### AC-006 — Authentication Service Unavailable

Given a user on the login page
When the authentication service is unavailable
Then an appropriate error message is displayed
And the user can retry authentication.

---

### US-003 — User Logout

- Requirements: FR-003
- Priority: High
- Status: Planned

**User Story**

As an authenticated user,
I want to sign out of TradeLog,
so that my private trading data remains protected.

**Acceptance Criteria**

#### AC-007 — Successful Logout

Given an authenticated user
When the user selects Sign Out
Then the current application session is ended
And the authentication page is displayed.

#### AC-008 — Protected Access After Logout

Given a user who has signed out
When the user attempts to access the dashboard
Then access is denied
And authentication is required.

#### AC-009 — Browser Back Navigation

Given a user who has signed out
When the user presses the browser Back button
Then protected trading data is not displayed.

---

### US-004 — Secure Session Management

- Requirements: FR-004
- Priority: Critical
- Status: Planned

**User Story**

As an authenticated user,
I want my session to be managed securely,
so that I can use TradeLog without
unnecessary authentication interruptions.

**Acceptance Criteria**

#### AC-010 — Session Persistence

Given an authenticated user with a valid session
When the user refreshes the application
Then the authenticated session is restored
And authorized trading data remains accessible.

#### AC-011 — Invalid Session Handling

Given a user with an invalid session
When the user requests protected data
Then the request is rejected
And authentication is required.

#### AC-012 — Session Renewal Failure

Given an authenticated user
When the session can no longer be renewed
Then protected access is terminated
And the authentication page is displayed.

---

### US-005 — Protected Application Access

- Requirements: FR-005
- Priority: Critical
- Status: Planned

**User Story**

As a registered user,
I want TradeLog to protect my account,
so that unauthorized visitors cannot
access my private trading information.

**Acceptance Criteria**

#### AC-013 — Unauthenticated Dashboard Access

Given an unauthenticated visitor
When the visitor attempts to access the dashboard
Then protected content is not displayed
And authentication is required.

#### AC-014 — Unauthorized Database Request

Given a request without valid authentication
When the request attempts to retrieve private data
Then no private records are returned.

#### AC-015 — Authorized Application Access

Given an authenticated user
When the user requests their own trading data
Then the authorized records are returned.

---

### US-006 — Account Recovery via Google

- Requirements: FR-014
- Priority: High
- Status: Planned

**User Story**

As a registered user,
I want to recover access through Google,
so that I do not need a separate
TradeLog password recovery process.

**Acceptance Criteria**

#### AC-016 — External Account Recovery

Given a user who cannot access their Google account
When the user requires credential recovery
Then Google's account recovery process is available
Through an appropriate external link.

#### AC-017 — Access After Google Account Recovery

Given a user who has recovered access
To the original Google account
When Google authentication succeeds
Then the existing TradeLog profile is retrieved
And existing trading data remains accessible.

#### AC-018 — No Custom Password Collection

Given a visitor on the authentication page
When the visitor reviews the available login options
Then TradeLog does not request or store
A Google account password.

---

## 5. Epic 002 — Trading Account Management

### US-007 — Custom Initial Balance

- Requirements: FR-006
- Priority: High
- Status: Planned

**User Story**

As a trader,
I want to configure my initial account balance,
so that my statistics reflect my starting capital.

**Acceptance Criteria**

#### AC-019 — Valid Initial Balance

Given an authenticated user creating an account
When the user submits valid account information
With an initial balance of 10000 USD
Then the account is created
And the dashboard balance is 10000 USD
And the net profit is 0 USD.

#### AC-020 — Minimum Initial Balance

Given a user creating a trading account
When the user submits valid account information
With an initial balance of 1 USD
Then the initial balance is accepted.

#### AC-021 — Below Minimum Initial Balance

Given a user creating a trading account
When the user attempts to save a balance of 0.99 USD
Then account creation is prevented
And a validation message is displayed.

#### AC-022 — Maximum Initial Balance

Given a user creating a trading account
When the user submits valid account information
With an initial balance of 10000000 USD
Then the initial balance is accepted.

#### AC-023 — Above Maximum Initial Balance

Given a user creating a trading account
When the user attempts to save 10000000.01 USD
Then account creation is prevented
And a validation message is displayed.

#### AC-024 — Invalid Initial Balance

Given a user creating a trading account
When the user attempts to submit an empty,
Negative, non-numeric, scientific notation,
Or excessive decimal precision value
Then account creation is prevented
And appropriate validation feedback is provided.

---

### US-008 — Multiple Trading Accounts

- Requirements: FR-007
- Priority: High
- Status: Planned

**User Story**

As a trader,
I want to create multiple trading accounts,
so that I can independently track my personal
capital, funded, and demo trading performance.

**Acceptance Criteria**

#### AC-025 — Successful Account Creation

Given an authenticated user
When the user submits a valid account name,
Account type, and initial balance
Then a new trading account is created
And associated with the current user.

#### AC-026 — Multiple Account Creation

Given a user with an existing trading account
When the user creates another valid account
Then both accounts are available
And each account has a unique identifier.

#### AC-027 — Supported Account Types

Given a user creating a trading account
When the user selects Personal Capital, Funded, or Demo
And submits valid account information
Then the selected account type is saved correctly
And unsupported account types are rejected.

#### AC-028 — Invalid Account Name

Given a user creating a trading account
When the account name is empty, whitespace-only,
Or exceeds 50 characters after trimming
And the user attempts to save the account
Then account creation is prevented
And a validation message is displayed.

#### AC-029 — Maximum Account Limit

Given a user with 19 trading accounts
When the user creates another valid account
Then the twentieth account is created successfully.

#### AC-030 — Account Limit Exceeded

Given a user with 20 trading accounts
When the user attempts to create another account
Then account creation is prevented
And the account limit is communicated clearly.

---

### US-009 — Trading Account Selection

- Requirements: FR-016
- Priority: High
- Status: Planned

**User Story**

As a trader with multiple accounts,
I want to switch between my trading accounts,
so that I can review their performance independently.

**Acceptance Criteria**

#### AC-031 — Successful Account Selection

Given a user with multiple trading accounts
When the user selects a trading account
Then the selected account becomes active
And its corresponding dashboard is displayed.

#### AC-032 — Account Data Separation

Given two trading accounts with different trades
When the user switches between the accounts
Then only the selected account's trades are displayed
And its financial metrics are calculated independently.

#### AC-033 — Account Selection Persistence

Given a user with an active trading account
That still exists and belongs to the user
When the user refreshes the application
Then the previously selected account is restored.

---

### US-010 — Account Editing and Deletion

- Requirements: FR-013
- Priority: Medium
- Status: Planned

**User Story**

As a trader,
I want to edit or delete my trading accounts,
so that I can maintain an organized journal.

**Acceptance Criteria**

#### AC-034 — Successful Account Editing

Given a user with an existing trading account
When the user updates its name or account type
Using valid information
Then the account details are updated
And existing trades remain unchanged.

#### AC-035 — Initial Balance Update

Given an existing trading account with recorded trades
When the user updates its initial balance
Using a valid amount
Then the balance and affected metrics are recalculated
And recorded trade values remain unchanged.

#### AC-036 — Invalid Account Update

Given a user editing an existing trading account
When the user submits invalid account information
Then the update is rejected
And the original account data remains unchanged.

#### AC-037 — Account Deletion Confirmation

Given a user with an existing trading account
When the user selects Delete Account
Then a confirmation message is displayed
And the consequences of deletion are explained.

#### AC-038 — Confirmed Account Deletion

Given a user reviewing an account deletion confirmation
When the user confirms the deletion
Then the selected account and its associated trades
Are removed from the active database
And other trading accounts remain unaffected.

#### AC-039 — Cancel Account Deletion

Given a user reviewing an account deletion confirmation
When the user cancels the deletion
Then the account and its trades remain unchanged.

---

### US-011 — Empty Account State Management

- Requirements: FR-017
- Priority: Medium
- Status: Planned

**User Story**

As a new trader,
I want clear instructions when I have no accounts,
so that I can easily start using TradeLog.

**Acceptance Criteria**

#### AC-040 — New User Empty State

Given an authenticated user with no trading accounts
When the user accesses TradeLog
Then an empty account state is displayed
And an option to create the first account is available.

#### AC-041 — Empty Trading Journal

Given a newly created trading account
When the user opens its trading journal
Then no trades are displayed
And the total trade count is zero
And the account balance equals the initial balance.

#### AC-042 — Last Account Deletion

Given a user with only one trading account
When the user confirms its deletion
Then the empty account state is displayed
And the user can create a new trading account.

---

## 6. Epic 003 — Cloud Trading Journal

### US-012 — Cloud-Based Trade Creation

- Requirements: FR-008
- Priority: High
- Status: Planned

**User Story**

As an authenticated trader,
I want to save my trades in the cloud,
so that my trading history remains available
across supported devices.

**Acceptance Criteria**

#### AC-043 — Successful Trade Creation

Given an authenticated user with an active trading account
When the user submits valid trade information
Then the trade is saved in the cloud database
And appears in the selected account's journal.

#### AC-044 — Correct Account Association

Given a user with multiple trading accounts
When the user creates a trade in one account
Then the trade is associated with that account
And does not appear in other accounts.

#### AC-045 — Invalid Trade Information

Given a user creating a trade
When the user submits invalid trade information
Then the trade is rejected
And appropriate validation feedback is provided.

#### AC-046 — Break-Even Trade

Given a user creating a valid trade
When the user saves a profit or loss of 0 USD
Then the trade is saved successfully
And the account balance remains unchanged.

#### AC-047 — Trade Creation Failure

Given a user submitting a valid trade
When the database request fails
Then an appropriate error message is displayed
And no false success confirmation is shown.

#### AC-048 — Duplicate Submission Prevention

Given a user submitting a valid trade
When the user repeatedly selects Save
Before the original request completes
Then only one trade is created.

---

### US-013 — Cloud-Based Trade Editing

- Requirements: FR-008
- Priority: High
- Status: Planned

**User Story**

As a trader,
I want to edit previously recorded trades,
so that I can correct inaccurate information.

**Acceptance Criteria**

#### AC-049 — Successful Trade Editing

Given an existing trade in the active account
When the user submits valid updated information
Then the trade is updated in the cloud database
And the updated information appears in the journal.

#### AC-050 — Invalid Trade Editing

Given an existing trade
When the user submits invalid updated information
Then the update is rejected
And the original trade remains unchanged.

#### AC-051 — Trade Editing Failure

Given a user editing an existing trade
When the database update fails
Then an appropriate error message is displayed
And no false success confirmation is shown.

---

### US-014 — Cloud-Based Trade Deletion

- Requirements: FR-008
- Priority: High
- Status: Planned

**User Story**

As a trader,
I want to delete incorrect trading records,
so that my journal remains accurate.

**Acceptance Criteria**

#### AC-052 — Successful Trade Deletion

Given an existing trade in the active account
When the user confirms trade deletion
Then the trade is removed from the cloud database
And no longer appears in the journal.

#### AC-053 — Cancel Trade Deletion

Given a user reviewing a deletion confirmation
When the user cancels the deletion
Then the trade remains unchanged.

#### AC-054 — Trade Deletion Failure

Given a user attempting to delete a trade
When the database request fails
Then an appropriate error message is displayed
And no false deletion confirmation is shown.

---

### US-015 — Cloud Data Persistence

- Requirements: FR-008
- Priority: High
- Status: Planned

**User Story**

As a trader,
I want my trading records to remain saved,
so that I do not lose my history when I close
the application or clear browser data.

**Acceptance Criteria**

#### AC-055 — Persistence After Refresh

Given a user with saved trading records
When the user refreshes the application
Then the saved records are retrieved
And their values remain unchanged.

#### AC-056 — Persistence After Logout

Given a user with saved trading records
When the user signs out and signs in again
Then the existing trading records are available.

#### AC-057 — Persistence After Browser Data Removal

Given a user with successfully saved cloud records
When the user clears local browser data
And authenticates using the same Google account
Then the previously saved cloud records are retrieved.

---

## 7. Epic 004 — Dashboard and Financial Analytics

### US-016 — Account-Specific Dashboard

- Requirements: FR-011
- Priority: High
- Status: Planned

**User Story**

As a trader,
I want an independent dashboard for each account,
so that I can accurately evaluate its performance.

**Acceptance Criteria**

#### AC-058 — Account Balance Calculation

Given an account with an initial balance of 10000 USD
And trades of +500 USD and -200 USD
When the dashboard is displayed
Then the account balance is 10300 USD.

#### AC-059 — Net Profit Calculation

Given an account with trades of +500 USD and -200 USD
When the dashboard is displayed
Then the net profit is 300 USD.

#### AC-060 — Win Rate Calculation

Given an account with two profitable trades
And two losing trades
When the dashboard is displayed
Then the win rate is 50 percent.

#### AC-061 — Profit Factor Calculation

Given an account with gross profits of 500 USD
And gross losses of 200 USD
When the dashboard is displayed
Then the profit factor is 2.50.

#### AC-062 — Maximum Drawdown Calculation

Given an account with an initial balance of 10000 USD
And sequential trades of +500 USD and -200 USD
When maximum drawdown is calculated
Then the displayed maximum drawdown is 1.90 percent
Rounded to two decimal places.

#### AC-063 — Total Trades Calculation

Given an account containing five saved trades
When the dashboard is displayed
Then the total trade count is five.

#### AC-064 — Equity Curve Accuracy

Given an account with an initial balance of 10000 USD
And sequential trades of +500 USD and -200 USD
When the equity curve is displayed
Then its values are 10000, 10500, and 10300 USD
In chronological order.

#### AC-065 — Daily Profit and Loss

Given an account with trades of +500 USD and -200 USD
Recorded on the same reporting day
When the daily profit and loss chart is displayed
Then that day's net result is 300 USD.

#### AC-066 — Dashboard Account Isolation

Given two accounts with different trading records
When the user switches between the accounts
Then all dashboard metrics reflect only
The currently selected account.

#### AC-067 — Dashboard Recalculation

Given an account containing existing trades
When a trade is successfully created, edited, or deleted
Then all affected dashboard metrics are recalculated
Using the updated account data.

#### AC-068 — Empty Dashboard

Given an account without trading records
When the dashboard is displayed
Then the balance equals the initial balance
And net profit, win rate, total trades,
Profit factor, and maximum drawdown are zero
And no invalid numerical values are displayed.

#### AC-069 — Break-Even Statistics

Given an account containing one winning trade,
One losing trade, and one break-even trade
When the dashboard is displayed
Then the total trade count is three
And the win rate is 33.33 percent
And the break-even trade adds no profit or loss.

---

### US-017 — Account-Specific CSV Export

- Requirements: FR-012
- Priority: Medium
- Status: Planned

**User Story**

As a trader,
I want to export my selected account's trading records,
so that I can analyze them using external tools.

**Acceptance Criteria**

#### AC-070 — Successful CSV Export

Given an account containing saved trades
When the user selects Export CSV
Then a valid CSV file is downloaded
Containing the selected account's trading records.

#### AC-071 — CSV Data Accuracy

Given an account containing known trading records
When the exported CSV file is inspected
Then its trade values match the saved records
And no trade is missing or duplicated.

#### AC-072 — CSV Account Isolation

Given a user with multiple trading accounts
When the user exports the active account
Then records from other accounts are excluded.

#### AC-073 — Empty Account Export

Given an account without trading records
When the user attempts to export its journal
Then the application communicates that
No trading records are available for export.

#### AC-074 — CSV Spreadsheet Safety

Given an exportable text field containing
A spreadsheet formula-like value
When the CSV file is generated
Then the exported value is safely encoded
To prevent unintended formula execution.

---

## 8. Epic 005 — Data Security and Synchronization

### US-018 — User Data Isolation

- Requirements: FR-009
- Priority: Critical
- Status: Planned

**User Story**

As a registered user,
I want my trading data to remain private,
so that other users cannot access or modify it.

**Acceptance Criteria**

#### AC-075 — Authorized Account Retrieval

Given two authenticated users with separate accounts
When User A requests their own trading accounts
Then only User A's accounts are returned.

#### AC-076 — Unauthorized Account Retrieval

Given User A and an account belonging to User B
When User A requests User B's account directly
Then no private account data is returned.

#### AC-077 — Unauthorized Trade Retrieval

Given User A and a trade belonging to User B
When User A requests that trade directly
Then no private trade data is returned.

#### AC-078 — Unauthorized Account Modification

Given User A and an account belonging to User B
When User A attempts to update that account
Then no unauthorized modification occurs.

#### AC-079 — Unauthorized Trade Modification

Given User A and a trade belonging to User B
When User A attempts to update that trade
Then no unauthorized modification occurs.

#### AC-080 — Unauthorized Account Deletion

Given User A and an account belonging to User B
When User A attempts to delete that account
Then the account and its trades remain unchanged.

#### AC-081 — Unauthorized Trade Deletion

Given User A and a trade belonging to User B
When User A attempts to delete that trade
Then the trade remains unchanged.

#### AC-082 — Unauthorized Trade Creation

Given User A and an account belonging to User B
When User A attempts to create a trade in that account
Then the request is rejected
And no unauthorized trade is created.

#### AC-083 — Ownership Manipulation Prevention

Given an authenticated user
When the user attempts to assign a new account
To another user's identifier
Then the unauthorized ownership assignment is rejected.

#### AC-084 — Database-Level Security

Given two authenticated test users
When direct database API requests are executed
Using their respective authentication sessions
Then Row Level Security prevents cross-user access
Independently of frontend restrictions.

#### AC-085 — Private Data After Account Switching

Given User A has signed out
And User B signs in using the same browser
When the application loads
Then User A's cached private data is not displayed
And only User B's authorized data is accessible.

---

### US-019 — Cross-Device Data Synchronization

- Requirements: FR-010
- Priority: High
- Status: Planned

**User Story**

As a trader,
I want to access my trading accounts
from different supported devices,
so that my records remain available
wherever I use TradeLog.

**Acceptance Criteria**

#### AC-086 — Cross-Device Account Access

Given a user with existing trading accounts
When the user authenticates on another device
Using the same Google account
Then the existing trading accounts are available.

#### AC-087 — Cross-Device Trade Creation

Given the same user authenticated on two devices
When a trade is successfully created on Device A
And the account data is refreshed on Device B
Then the new trade is displayed on Device B.

#### AC-088 — Cross-Device Trade Editing

Given the same user authenticated on two devices
When a trade is successfully edited on Device A
And the account data is refreshed on Device B
Then the updated trade is displayed on Device B.

#### AC-089 — Cross-Device Trade Deletion

Given the same user authenticated on two devices
When a trade is successfully deleted on Device A
And the account data is refreshed on Device B
Then the deleted trade is no longer displayed.

#### AC-090 — Network Failure Handling

Given a user with an active application session
When the network connection becomes unavailable
During a database operation
Then an appropriate connection error is displayed
And the application does not falsely confirm success.

#### AC-091 — Data Recovery After Reconnection

Given a user whose network connection was interrupted
When connectivity is restored
And the user refreshes the account data
Then the latest committed cloud records are retrieved.

#### AC-092 — Cross-Device Dashboard Consistency

Given the same user accessing the same account
From two supported devices
When both devices retrieve the same saved records
Then their financial dashboard metrics match.

---

## 9. Requirements Traceability

| User Story | Functional Requirements | Acceptance Criteria |
|---|---|---|
| US-001 | FR-001, FR-015 | AC-001 to AC-003 |
| US-002 | FR-002, FR-018 | AC-004 to AC-006 |
| US-003 | FR-003 | AC-007 to AC-009 |
| US-004 | FR-004 | AC-010 to AC-012 |
| US-005 | FR-005 | AC-013 to AC-015 |
| US-006 | FR-014 | AC-016 to AC-018 |
| US-007 | FR-006 | AC-019 to AC-024 |
| US-008 | FR-007 | AC-025 to AC-030 |
| US-009 | FR-016 | AC-031 to AC-033 |
| US-010 | FR-013 | AC-034 to AC-039 |
| US-011 | FR-017 | AC-040 to AC-042 |
| US-012 | FR-008 | AC-043 to AC-048 |
| US-013 | FR-008 | AC-049 to AC-051 |
| US-014 | FR-008 | AC-052 to AC-054 |
| US-015 | FR-008 | AC-055 to AC-057 |
| US-016 | FR-011 | AC-058 to AC-069 |
| US-017 | FR-012 | AC-070 to AC-074 |
| US-018 | FR-009 | AC-075 to AC-085 |
| US-019 | FR-010 | AC-086 to AC-092 |

## 10. Epic Summary

| Epic | Module | User Stories | Acceptance Criteria |
|---|---|---:|---:|
| EPIC-001 | Authentication | 6 | 18 |
| EPIC-002 | Trading Account Management | 5 | 24 |
| EPIC-003 | Cloud Trading Journal | 4 | 15 |
| EPIC-004 | Dashboard and Financial Analytics | 2 | 17 |
| EPIC-005 | Data Security and Synchronization | 2 | 18 |
| Total | | 19 | 92 |

## 11. Requirements Coverage

| Metric | Total |
|---|---:|
| Epics Defined | 5 |
| User Stories Defined | 19 |
| Functional Requirements Defined | 18 |
| Functional Requirements Mapped | 18 |
| Functional Requirements Mapping Coverage | 100% |
| Acceptance Criteria Defined | 92 |
| Acceptance Criteria Executed | 0 |
| Acceptance Criteria Passed | 0 |
| Acceptance Criteria Failed | 0 |
| Acceptance Criteria Pending Execution | 92 |

Functional requirements mapping coverage does
not represent test execution coverage.

No V1.1 acceptance criteria have been executed
at this stage.

## 12. Non-Functional Requirements Validation

The following non-functional requirements
will be addressed through technical design,
dedicated test cases, and release validation:

- NFR-001: Security.
- NFR-002: Data Integrity.
- NFR-003: Responsive Design.
- NFR-004: Usability.
- NFR-005: Performance.
- NFR-006: Maintainability.
- NFR-007: Cross-Browser Compatibility.
- NFR-008: Testability.
- NFR-009: Free-Tier Cost Management.

Measurable acceptance thresholds must be
defined before final release approval.

## 13. Planned Testing Techniques

- Functional testing.
- Exploratory testing.
- Positive testing.
- Negative testing.
- Boundary value analysis.
- Equivalence partitioning.
- Authentication testing.
- Authorization testing.
- Database testing.
- Data integrity testing.
- Cross-browser testing.
- Responsive design testing.
- Regression testing.
- Automated end-to-end testing.
- Production smoke testing.

## 14. Release Acceptance Criteria

TradeLog V1.1 may be recommended for release
when the following conditions are satisfied:

- Approved functional requirements are implemented.
- All mandatory acceptance criteria pass.
- No unresolved critical or high-severity defects remain.
- User data isolation is verified.
- Database security policies are verified.
- Financial calculations are verified.
- Regression testing is completed.
- Build and lint validations pass.
- Automated critical-path tests pass.
- Test evidence is documented and reviewed.
- Production verification is completed.
- Applicable free-tier limits are respected.
- Known limitations and residual risks are documented.
- Final release approval is recorded.

## 15. Open Technical Decisions

- Database schema and relationships.
- Existing V1.0 localStorage data migration.
- Session expiration and token renewal rules.
- Reporting timezone and trade date handling.
- Profit factor handling when gross losses are zero.
- Drawdown handling for zero or negative balances.
- Concurrent updates and conflict handling.
- Database backup and retention limitations.
- User profile and personal data deletion.
- Google OAuth production configuration.
- Automated authentication testing strategy.
- Performance acceptance thresholds.
- Backend enforcement of account limits.
- Free-tier usage monitoring.

These decisions must be resolved or explicitly
accepted as documented limitations before release.

## 16. Document Status

All five functional epics have been drafted.

The user stories and acceptance criteria
are pending final review and implementation.

No V1.1 feature implementation or test execution
is implied by this document.

---

Prepared by Eduardo Botero

TradeLog V1.1
Software Development and Quality Assurance Project


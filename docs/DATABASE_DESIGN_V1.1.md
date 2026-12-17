
# TradeLog V1.1 — Database Design Specification

## 1. Document Information

| Field | Details |
|---|---|
| Project | TradeLog |
| Version | V1.1 |
| Author | Eduardo Botero |
| Branch | develop/v1.1 |
| Database | PostgreSQL |
| Backend Provider | Supabase |
| Authentication | Google OAuth |
| Document Version | 1.0 |
| Status | Draft |
| Date | December 17, 2026 |
| Initial Budget | 0 COP |

## 2. Objective

Design a secure relational database architecture
for TradeLog V1.1.

The database must support:

- Multiple authenticated users.
- Independent trading accounts.
- Custom initial balances.
- Cloud-based trading records.
- Account-specific financial analytics.
- Secure user data isolation.
- Cross-device data access.
- Backend data validation.

## 3. Reference Documents

- REQUIREMENTS_V1.1.md
- USER_STORIES_V1.1.md
- V1.0 Final QA Test Report.

## 4. System Architecture

The application uses the following components:

- React: frontend application.
- Vite: development and build environment.
- Google OAuth: external identity provider.
- Supabase Auth: authentication and sessions.
- PostgreSQL: relational database.
- Supabase API: database communication.
- Row Level Security: data access control.
- Vercel: frontend deployment.
- GitHub: source control.
- Playwright: planned automated testing.

The frontend must never contain privileged
database credentials.

## 5. Entity Relationship Diagram

```mermaid
erDiagram
    AUTH_USERS ||--|| PROFILES : has
    PROFILES ||--o{ TRADING_ACCOUNTS : owns
    TRADING_ACCOUNTS ||--o{ TRADES : contains

    AUTH_USERS {
        uuid id PK
    }

    PROFILES {
        uuid id PK,FK
        text display_name
        timestamptz created_at
        timestamptz updated_at
    }

    TRADING_ACCOUNTS {
        uuid id PK
        uuid user_id FK
        text account_name
        text account_type
        numeric initial_balance
        text currency
        timestamptz created_at
        timestamptz updated_at
    }

    TRADES {
        uuid id PK
        uuid account_id FK
        text asset
        text direction
        numeric lot_size
        numeric profit_loss
        timestamptz trade_date
        timestamptz created_at
        timestamptz updated_at
    }
```

## 6. Database Tables

### 6.1 Authentication Users

Table: auth.users

Managed by Supabase Auth.

Responsibilities:

- User identity.
- Google OAuth authentication.
- Authentication session management.
- Unique user identifiers.

TradeLog does not collect or store
Google account passwords.

### 6.2 User Profiles

Table: public.profiles

| Column | Data Type | Constraints |
|---|---|---|
| id | UUID | Primary Key, Foreign Key |
| display_name | TEXT | Optional |
| created_at | TIMESTAMPTZ | NOT NULL |
| updated_at | TIMESTAMPTZ | NOT NULL |

The profile identifier references auth.users.id.

Each authenticated user must have one
corresponding TradeLog profile.

Profile creation must be idempotent.

### 6.3 Trading Accounts

Table: public.trading_accounts

| Column | Data Type | Constraints |
|---|---|---|
| id | UUID | Primary Key |
| user_id | UUID | Foreign Key, NOT NULL |
| account_name | TEXT | NOT NULL |
| account_type | TEXT | NOT NULL |
| initial_balance | NUMERIC | NOT NULL |
| currency | TEXT | NOT NULL |
| created_at | TIMESTAMPTZ | NOT NULL |
| updated_at | TIMESTAMPTZ | NOT NULL |

The user_id references profiles.id.

Each trading account belongs to one user.

Supported account types:

| Database Value | Display Label |
|---|---|
| personal_capital | Personal Capital |
| funded | Funded |
| demo | Demo |

### 6.4 Trades

Table: public.trades

| Column | Data Type | Constraints |
|---|---|---|
| id | UUID | Primary Key |
| account_id | UUID | Foreign Key, NOT NULL |
| asset | TEXT | NOT NULL |
| direction | TEXT | NOT NULL |
| lot_size | NUMERIC | NOT NULL |
| profit_loss | NUMERIC | NOT NULL |
| trade_date | TIMESTAMPTZ | NOT NULL |
| created_at | TIMESTAMPTZ | NOT NULL |
| updated_at | TIMESTAMPTZ | NOT NULL |

The account_id references trading_accounts.id.

Each trade belongs to exactly one trading account.

Trade ownership is determined through
the associated trading account.

## 7. Database Relationships

| Parent | Child | Relationship |
|---|---|---|
| auth.users | profiles | One-to-One |
| profiles | trading_accounts | One-to-Many |
| trading_accounts | trades | One-to-Many |

Foreign keys must prevent orphaned records.

Confirmed trading account deletion must
remove associated trades through
a controlled cascading relationship.

User profile and identity deletion
procedures require additional review.

## 8. Data Validation Rules

### 8.1 Trading Accounts

| Field | Validation Rule |
|---|---|
| Account Name | 1–50 characters after trimming |
| Account Type | personal_capital, funded, demo |
| Initial Balance | 1 to 10000000 USD |
| Decimal Precision | Maximum 2 decimal places |
| Currency | USD |
| Accounts Per User | Maximum 20 |

Account limits must be enforced atomically
at the backend to prevent concurrent requests
from bypassing the maximum account count.

### 8.2 Trades

| Field | Validation Rule |
|---|---|
| Asset | Supported trading asset |
| Direction | BUY or SELL |
| Lot Size | 0.01 to 1000 |
| Profit/Loss | -10000000 to 10000000 |
| Decimal Precision | Maximum 2 decimal places |
| Break-Even | Allowed |
| Account Association | Valid authorized account |

Numeric values must be finite.

Database validation must reject values
with excessive decimal precision rather
than silently rounding invalid inputs.

Scientific notation must be rejected
at the form input boundary.

The backend must enforce numeric range,
precision, and ownership independently
of frontend validation.

## 9. Row Level Security

Row Level Security must be enabled
on every application data table.

Unauthenticated users must not have
access to private trading information.

### 9.1 Profiles

Authenticated users may:

- Read their own profile.
- Update permitted fields of their own profile.

Users must not access or modify
another user's profile.

Profile creation is handled through
a controlled authentication workflow.

### 9.2 Trading Accounts

Authenticated users may:

- Create accounts assigned to themselves.
- Read their own trading accounts.
- Update their own trading accounts.
- Delete their own trading accounts.

Users must not:

- Access another user's accounts.
- Assign accounts to another user.
- Modify account ownership.
- Exceed the account creation limit.

### 9.3 Trades

Authenticated users may:

- Create trades in their own accounts.
- Read trades from their own accounts.
- Update trades in their own accounts.
- Delete trades from their own accounts.

Users must not:

- Access another user's trades.
- Create trades in unauthorized accounts.
- Transfer trades to unauthorized accounts.
- Modify or delete unauthorized records.

Security policies must validate ownership
for both existing and newly submitted records.

## 10. Financial Data Strategy

Financial statistics must be calculated
from the initial balance and saved trades.

Calculated balances and statistics
will not be stored as independent values
in the initial database design.

### 10.1 Account Balance

Account Balance = Initial Balance + Net Profit

### 10.2 Net Profit

Net Profit = Sum of Trade Profit/Loss

### 10.3 Win Rate

Win Rate = Winning Trades / Total Trades * 100

Break-even trades count toward total trades
but do not count as winning trades.

An empty account returns a win rate of zero.

### 10.4 Profit Factor

Profit Factor = Gross Profit / Absolute Gross Loss

Special handling is required when
gross losses equal zero.

### 10.5 Maximum Drawdown

Maximum Drawdown is the largest percentage
decline from a historical equity peak.

Zero and negative equity scenarios
require explicit calculation rules.

### 10.6 Equity Curve

The equity curve starts at the initial balance.

Each subsequent point represents the
cumulative result after a recorded trade.

Trades must use deterministic chronological
ordering, including a tie-breaking identifier.

### 10.7 Daily Profit and Loss

Daily P&L aggregates trade results
by the applicable reporting date.

The reporting timezone must be defined
before implementation.

## 11. Database Indexing

Planned indexes:

| Table | Indexed Columns |
|---|---|
| profiles | id |
| trading_accounts | id |
| trading_accounts | user_id |
| trades | id |
| trades | account_id, trade_date, id |

Primary key indexes are created automatically.

Additional indexes will be evaluated
based on query performance.

## 12. Data Integrity

The database must enforce:

- Unique primary keys.
- Valid foreign key relationships.
- Required fields.
- Valid account types.
- Valid trade directions.
- Numeric range restrictions.
- Numeric precision restrictions.
- User ownership restrictions.
- Controlled cascading deletion.
- Consistent creation and update timestamps.

Database constraints and security policies
must not rely exclusively on the frontend.

## 13. Cloud Synchronization

PostgreSQL is the authoritative source
of trading account and trade data.

Successfully committed records must
be accessible across supported devices.

The initial implementation supports
synchronization through data retrieval
and refresh operations.

Real-time synchronization and offline
write queues are outside the initial scope.

Failed database operations must not
produce false success confirmations.

## 14. Existing V1.0 Data Migration

TradeLog V1.0 stores trading records
in browser localStorage.

Existing records must not be silently
deleted or assigned to an authenticated user.

Migration requires a separate design covering:

- Explicit user consent.
- Source data validation.
- Account selection.
- Duplicate prevention.
- Migration failure handling.
- Preservation of original local records.

Automatic migration is not yet approved.

## 15. Security and Privacy

The application must:

- Use HTTPS in deployed environments.
- Protect authenticated sessions.
- Enforce Row Level Security.
- Prevent cross-user data exposure.
- Clear private frontend state after logout.
- Avoid exposing privileged API keys.
- Avoid logging authentication tokens.
- Use fictional data in public QA evidence.
- Keep sensitive configuration out of GitHub.

A public client key may be used in
the frontend only with correctly
configured database security policies.

Privileged service credentials must
remain in trusted server environments.

## 16. Database Testing Strategy

Planned database test categories:

- Schema validation.
- Primary key validation.
- Foreign key validation.
- Required field validation.
- Numeric boundary testing.
- Numeric precision testing.
- CRUD operation testing.
- Authentication testing.
- Authorization testing.
- Row Level Security testing.
- Cross-user data isolation.
- Cascading deletion testing.
- Concurrent account creation testing.
- Duplicate submission testing.
- Data persistence testing.
- Cross-device synchronization testing.

Database security testing must include
at least two independent test users.

Direct API requests must be tested
independently of frontend restrictions.

## 17. Environment Strategy

### Development

- Git branch: develop/v1.1.
- Local React development environment.
- Dedicated development database.
- Fictional trading records.
- Test authentication accounts.

### Production

- Git branch: main.
- Vercel deployment.
- Separate production data environment.
- Approved production configuration.
- Verified database security policies.

Development must not modify existing
V1.0 production functionality.

Environment separation must remain
within applicable free-tier limits.

## 18. Budget Constraints

Initial operating budget: 0 COP.

Planned services:

- Supabase Free.
- Google OAuth.
- GitHub.
- Vercel Hobby, subject to permitted use.
- Open-source development tools.
- Open-source testing tools.

Current service limits and eligibility
must be verified before deployment.

No paid service may be activated
without explicit approval.

## 19. Open Technical Decisions

- Profile creation mechanism.
- Database migration implementation.
- Atomic account limit enforcement.
- Supported asset validation strategy.
- Duplicate request prevention mechanism.
- Session expiration behavior.
- Reporting timezone.
- Profit factor zero-loss behavior.
- Maximum drawdown edge cases.
- Concurrent trade update behavior.
- Database backup and retention.
- User data deletion procedure.
- Performance acceptance thresholds.
- Free-tier environment availability.

## 20. Implementation Status

| Component | Status |
|---|---|
| Conceptual Database Design | Drafted |
| Physical Database Schema | Pending |
| Supabase Project | Pending |
| SQL Migration Files | Pending |
| Database Constraints | Pending |
| Row Level Security Policies | Pending |
| Google OAuth Configuration | Pending |
| Frontend Integration | Pending |
| Database Testing | Pending |
| Security Testing | Pending |
| Production Deployment | Pending |

This document defines the proposed
database architecture.

No database tables, security policies,
or backend functionality have been
implemented or verified at this stage.

---

Prepared by Eduardo Botero

TradeLog V1.1
Software Development and Quality Assurance Project

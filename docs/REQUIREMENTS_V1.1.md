
# TradeLog V1.1 — Software Requirements Specification

## 1. Project Information

| Field | Details |
|---|---|
| Project | TradeLog |
| Target Version | V1.1 |
| Author | Eduardo Botero |
| Development Branch | develop/v1.1 |
| Baseline Version | v1.0.0 |
| Document Version | 1.1 |
| Status | Draft |
| Date | December 17, 2026 |
| Initial Budget | 0 COP |

## 2. Project Objective

Transform TradeLog into a secure, multi-user
trading journal with cloud-based data storage,
Google authentication, personalized trading
accounts, and cross-device synchronization.

The application must operate within the
available free-tier service limits.

## 3. Functional Requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-001 | User Registration via Google | High |
| FR-002 | User Login via Google | High |
| FR-003 | User Logout | High |
| FR-004 | Secure Session Management | Critical |
| FR-005 | Protected Application Access | Critical |
| FR-006 | Custom Initial Balance | High |
| FR-007 | Multiple Trading Accounts | High |
| FR-008 | Cloud-Based Trade Storage | High |
| FR-009 | User Data Isolation | Critical |
| FR-010 | Cross-Device Data Synchronization | High |
| FR-011 | Account-Specific Dashboard | High |
| FR-012 | Account-Specific CSV Export | Medium |
| FR-013 | Account Editing and Deletion | Medium |
| FR-014 | Account Recovery via Google | High |
| FR-015 | Automatic User Profile Creation | High |
| FR-016 | Trading Account Selection | High |
| FR-017 | Empty Account State Management | Medium |
| FR-018 | Authentication Error Handling | High |

## 4. Non-Functional Requirements

| ID | Requirement | Priority |
|---|---|---|
| NFR-001 | Security | Critical |
| NFR-002 | Data Integrity | Critical |
| NFR-003 | Responsive Design | High |
| NFR-004 | Usability | High |
| NFR-005 | Performance | High |
| NFR-006 | Maintainability | Medium |
| NFR-007 | Cross-Browser Compatibility | High |
| NFR-008 | Testability | High |
| NFR-009 | Free-Tier Cost Management | Critical |

## 5. Existing Functionality

All supported TradeLog V1.0 functionality must
remain available unless explicitly modified
by the approved V1.1 requirements.

Existing functionality includes:

- Trading Dashboard.
- Trading Journal.
- Trade creation, editing, and deletion.
- Financial performance calculations.
- Equity Curve.
- Daily Profit and Loss.
- Input validation.
- CSV export.
- Responsive design.

## 6. Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| JavaScript | Application logic |
| Vite | Development and build |
| Supabase Auth | Authentication |
| Google OAuth | Identity provider |
| PostgreSQL | Cloud database |
| Row Level Security | Data access control |
| Git | Version control |
| GitHub | Repository hosting |
| Vercel | Application deployment |
| Playwright | Automated testing |
| ESLint | Static code analysis |

## 7. User Stories

User stories will be documented during
requirements analysis.

Each user story must reference its associated
functional requirements.

## 8. Acceptance Criteria

Acceptance criteria will be defined for each
functional requirement.

Criteria must be measurable, testable,
and traceable to documented test cases.

## 9. Security Requirements

- Authentication must use Google OAuth
  through Supabase Auth.
- TradeLog must not collect or store
  Google account passwords.
- Unauthenticated users must not access
  protected application resources.
- Users must only access their own data.
- Database access must be protected using
  Row Level Security policies.
- Unauthorized requests must be rejected.
- Authentication sessions must be managed
  securely.
- Sensitive credentials must not be committed
  to the GitHub repository.
- Account recovery must be handled by Google.
- User data isolation must be verified through
  positive and negative authorization tests.

## 10. Release Strategy

Development and testing will be performed
on the develop/v1.1 branch.

The main branch will remain the stable
production baseline until V1.1 satisfies
the defined release acceptance criteria.

The v1.0.0 Git tag will preserve the
previous QA-verified release.

## 11. QA Strategy

- Requirements analysis.
- User story validation.
- Acceptance criteria definition.
- Test case design.
- Requirements traceability.
- Functional testing.
- Positive and negative testing.
- Boundary value analysis.
- Authentication testing.
- Authorization testing.
- Database testing.
- Regression testing.
- Automated end-to-end testing.
- Production verification.

## 12. Open Decisions

- Database schema.
- Trading account limits.
- Initial balance validation boundaries.
- Existing localStorage data migration.
- Account deletion behavior.
- User data deletion and retention.
- Session expiration rules.
- Performance acceptance thresholds.
- Google OAuth production configuration.
- Automated testing authentication strategy.

## 13. Authentication Design Decision

TradeLog V1.1 will use Google OAuth as its
initial authentication method.

Users will authenticate using an existing
Google account.

TradeLog will not require users to create
a separate password.

Phone number authentication and SMS
verification are excluded from V1.1.

Account credential recovery will be handled
through Google's account recovery process.

Supabase Auth will manage application
authentication sessions.

PostgreSQL Row Level Security policies must
enforce user-specific data access.

## 14. Budget and Cost Constraints

The initial development and operating
budget is 0 COP.

The project will use free-tier services
and open-source development tools.

Paid subscriptions and paid SMS services
are excluded from the initial release.

Service usage must remain within applicable
free-tier limits and terms of service.

Any future paid service requires explicit
approval before implementation.

## 15. Out of Scope

- SMS authentication.
- Phone number registration.
- Custom password management.
- Paid subscription functionality.
- Payment processing.
- Broker API integration.
- Automated trade execution.
- Commercial monetization.

---

Prepared by Eduardo Botero

TradeLog V1.1
Software Development and Quality Assurance Project

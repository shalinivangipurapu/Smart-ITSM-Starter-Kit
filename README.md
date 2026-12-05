# Smart ITSM — Complete ServiceNow Project Kit

A final-year project starter implementation for a Smart IT Service Management application on ServiceNow.

## Important status
This ZIP contains the project source code, configuration specifications, test cases, and build guide. It is **not an exported ServiceNow Update Set** and it has **not been deployed** to your Personal Developer Instance (PDI). ServiceNow changes must be created/imported in your own instance.

## Application design
- Application: Smart ITSM
- Suggested scope: `x_sitsm_smart_itsm`
- Suggested incident table: `x_sitsm_smart_itsm_incident`
- Number prefix: `SITS`
- Number start: `1000`

**Scope/table naming note:** ServiceNow may generate a different scope or table name. Use the actual names shown in your instance. If the generated table name differs, update the scripts/configuration accordingly.

## Included
- Complete table and field specification (`config/fields.csv`)
- Assignment group setup (`config/assignment_groups.csv`)
- Three Business Rule scripts:
  - Calculate priority from impact and urgency
  - Auto-assign by category
  - Validate and audit resolution
- Optional Script Include for reusable priority calculation
- Suggested roles/ACLs and application modules
- Test cases and project report outline
- Step-by-step build guide

## Build order
1. Create a scoped application named **Smart ITSM**.
2. Create the custom table using the field specification.
3. Create the assignment groups listed in `config/assignment_groups.csv`.
4. Create the Business Rules using `docs/business_rules.md`.
5. Create application modules using `docs/application_modules.md`.
6. Configure roles and ACLs using `docs/security.md`.
7. Run the test cases in `tests/test_cases.md`.
8. Capture screenshots and prepare your final report using `docs/project_report_outline.md`.

## Table fields
See `config/fields.csv`. If you already created `short_description`, `description`, and `caller`, do not create them again.

## Business Rule setup
Create these rules on your custom incident table:
- `SITS - Calculate Priority`: Before, Insert + Update, Order 100
- `SITS - Auto Assignment`: Before, Insert + Update, Order 200
- `SITS - Resolution Audit`: Before, Update, Order 300

Paste the corresponding `.js` file into the Business Rule ** script field**. Set **Advanced** to true.

## Important implementation note
The assignment script looks up groups by exact name. Create the five groups exactly as listed, or change the names in `scripts/BR_Auto_Assignment.js`.

## Demo flow
1. Submit a new incident with category Software, impact 1, urgency 2.
2. Confirm priority becomes 2.
3. Confirm assignment group becomes IT - Software Support.
4. Set state to Resolved and leave resolution notes blank; save should be blocked.
5. Add resolution notes and resolve again; resolved timestamp and user should be recorded.

## Academic submission
This kit is a working implementation blueprint. Your college submission should include:
- Problem statement and objectives
- Existing vs proposed system
- Architecture and module descriptions
- Implementation screenshots from your own PDI
- Test results
- Limitations and future enhancements

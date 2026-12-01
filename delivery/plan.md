# Dependent claim privacy delivery plan

| Scenario ID | Requirement | Code to change | Unit test name | Gherkin scenario |
| --- | --- | --- | --- | --- |
| 001-US3-AS1 | 001-FR-011: Show routine claims and hide sensitive claims for dependents aged 13 through 17. | `src/claim-visibility.js` | `001-US3-AS1: shows routine and hides sensitive adolescent claims` | none |
| 001-US3-AS2 | 001-FR-011: Fail closed when age or either privacy fact is unknown, or age is invalid. | `src/claim-visibility.js` | `001-US3-AS2: hides claims when confidentiality status is unknown` | none |
| 001-US3-AS3 | 001-FR-011: Hide all claims for a dependent with a confidential communication request. | `src/claim-visibility.js` | `001-US3-AS3: makes confidential child's claim list match an empty list` | A confidential child looks like a child with no claims |
| 001-US3-AS4 | 001-FR-012: Hidden claims must not affect any claim-list response field, count, or billed total. | `src/claim-visibility.js` | `001-US3-AS4: keeps hidden adolescent claims out of every list field` | A sensitive adolescent claim leaves no trace in the list |
| 001-US3-AS5 | 001-FR-012: Adult dependents' claims are private, and the privacy message must not reveal whether claims exist. | `src/claim-visibility.js` | `001-US3-AS5: keeps adult privacy response independent of claims` | An adult dependent's privacy message reveals no claims |
| 001-US3-AS6 | 001-FR-013: A hidden claim lookup must match a nonexistent claim; only authenticated subscribers may list or look up claims. | `src/claim-visibility.js` | `001-US3-AS6: returns the same 404 response for hidden and missing claims` | A hidden claim looks like a claim that does not exist |

## Conflicts and open questions

- No conflicts found between the approved change, the feature, and the inspected `src/claim-status.js`.
- The feature has no Gherkin scenarios tagged `001-US3-AS1` or `001-US3-AS2`; those rows therefore have no Gherkin mapping.
- Open question: 001-FR-013's authenticated-subscriber restriction is not exercised by a tagged Gherkin scenario. The existing `src/claim-status.js` enforces it; should the delivery add separate unit tests for unauthenticated and non-subscriber callers?

## Human review

Reviewed by: Human reviewer
Decision: Approved for test-first implementation
Checked: one row per scenario ID; only `src/claim-visibility.js` changes; no spec or feature edits

# Test cases

| ID | Test | Input/action | Expected result |
|---|---|---|---|
| TC01 | Create incident | Category=software, Impact=1, Urgency=2 | Record saves; priority=2 |
| TC02 | Auto assignment | Category=network; assignment group blank | IT - Network Support assigned |
| TC03 | Preserve manual assignment | Choose another group before save | Business Rule does not overwrite it |
| TC04 | Priority update | Change urgency from 2 to 1 | Priority recalculates |
| TC05 | Resolution validation | Set State=Resolved with blank Resolution Notes | Save is blocked with error |
| TC06 | Resolution audit | Add notes and set State=Resolved | Resolved At and Resolved By populated |
| TC07 | General category | Category=other; assignment group blank | IT - General Support assigned |
| TC08 | Caller reference | Select a valid user | Caller reference is stored |

# Roles and access control suggestions

For a classroom/demo PDI, start with the application roles:
- `x_sitsm_smart_itsm.user` — can create and view incidents
- `x_sitsm_smart_itsm.agent` — can work assigned incidents
- `x_sitsm_smart_itsm.admin` — can administer the app

Suggested ACL design (configure and test carefully):
- Read: user can read own incidents; agent can read incidents assigned to their group; admin can read all.
- Create: user, agent, admin.
- Write: agent/admin; users may edit their own incidents only while state is New.
- Delete: admin only.

Do not assume these permissions are enforced until ACL records are created and tested with impersonation. For a simple project demo, you may first use admin access, then implement ACLs as an enhancement.

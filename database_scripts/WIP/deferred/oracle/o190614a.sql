/* Don't add this SQL script now */

/* Add a new Allow Create and Schedule Audits field that is not-null and defaulting to 'F' to the AM PW Admin table. */
ALTER TABLE AM_PWADMIN ADD ALW_CREATE_SCHED_AUDIT VARCHAR2(1 CHAR) DEFAULT 'F' NOT NULL;

/* Delete the Menu Item Access entry for Audit Scheduling, as it has been decided that this is being eliminated from the Web client, as per ticket 36825. */
DELETE FROM AC_MENU WHERE MENU_ITEM = 'frmAmAuditMaint';

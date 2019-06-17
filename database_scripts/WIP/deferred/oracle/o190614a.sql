/* Add a new Allow Create and Schedule Audits field that is not-null and defaulting to 'F' to the AM PW Admin table. */
ALTER TABLE AM_PWADMIN ADD ALW_CREATE_SCHED_AUDIT VARCHAR2(1 CHAR) DEFAULT 'F' NOT NULL;

UPDATE
	AM_PWADMIN
SET
	AM_PWADMIN.ALW_CREATE_SCHED_AUDIT = 'T'
FROM
	AC_MODULE_ACCESS AS MODULE_ACCESS ON DST_TABLE.SECURITY_GROUP = MODULE_ACCESS.SECURITY_GROUP
	INNER JOIN AC_MENU AS MENU ON MODULE_ACCESS.MENU_ID = MENU.MENU_ID
WHERE
	MODULE_ACCESS.ACCESS_TYPE = 'E' AND MENU.MENU_ITEM = 'frmAmAuditMaint';
 
/* Delete the Menu Item Access entry for Audit Scheduling, as it has been decided that this is being eliminated from the Web client, as per ticket 36825. */
DELETE FROM AC_MENU WHERE MENU_ITEM = 'frmAmAuditMaint';
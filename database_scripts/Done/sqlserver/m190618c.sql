/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Travis
       date: 06/18/2019
   versions: WEB
      issue: 
       desc: Add a new Allow Create and Schedule Audits field that is not-null and defaulting to 'F' to the AM PW Admin table.
	         Set ALW_CREATE_SCHED_AUDIT to 'T' for Security Groups where Menu Item Access Key 'frmAmAuditMaint' = 'E'.
 New Fields: 
*/

ALTER TABLE AM_PWADMIN ADD ALW_CREATE_SCHED_AUDIT NVARCHAR(1) DEFAULT 'F' NOT NULL;

UPDATE
	AM_PWADMIN
SET
	AM_PWADMIN.ALW_CREATE_SCHED_AUDIT = 'T'
FROM
	AM_PWADMIN AS DST_TABLE
	INNER JOIN AC_MODULE_ACCESS AS MODULE_ACCESS ON DST_TABLE.SECURITY_GROUP = MODULE_ACCESS.SECURITY_GROUP AND DST_TABLE.BUSINESS_UNIT = MODULE_ACCESS.BUSINESS_UNIT
	INNER JOIN AC_MENU AS MENU ON MODULE_ACCESS.MENU_ID = MENU.MENU_ID
WHERE
	MODULE_ACCESS.ACCESS_TYPE = 'E' AND MENU.MENU_ITEM = 'frmAmAuditMaint';

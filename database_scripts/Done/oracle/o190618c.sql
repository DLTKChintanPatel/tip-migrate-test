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

ALTER TABLE AM_PWADMIN ADD ALW_CREATE_SCHED_AUDIT VARCHAR2(1 CHAR) DEFAULT 'F' NOT NULL;

UPDATE
	AM_PWADMIN
SET
	AM_PWADMIN.ALW_CREATE_SCHED_AUDIT = 'T'
WHERE
  (AM_PWADMIN.SECURITY_GROUP, AM_PWADMIN.BUSINESS_UNIT) IN
  (SELECT MODULE_ACCESS.SECURITY_GROUP, MODULE_ACCESS.BUSINESS_UNIT
   FROM AC_MODULE_ACCESS MODULE_ACCESS INNER JOIN AC_MENU MENU ON MODULE_ACCESS.MENU_ID = MENU.MENU_ID
   WHERE MODULE_ACCESS.ACCESS_TYPE = 'E' AND MENU.MENU_ITEM = 'frmAmAuditMaint');

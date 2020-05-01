/*
  TIPQA ORACLE R12.2.5 Script
  Grant necessary privs to TIPQA user on the Oracle MRP system for PO Attachments.
  Copyright (C) TIP Technologies, Inc. 1989-2020

  Generated via SqlViewUtility on 4/28/2020
  Version 7.10.13.153

  Description:
  mob 2/17/2020 #39285: Changed all the Oracle table schema references to APPS to make TIPQA-Oracle views EBS compliant.
  mob 12/7/2017 #33478: Add grants for the tables used in TIPQA_PO_ATTACHMENTS_DV.

*/

spool TIPQA_PO_ATTACHMENTS_DV_GRNT.log
set echo on;
  
--connect apps/apps;

GRANT SELECT ON APPS.FND_ATTACHED_DOCUMENTS_A TO <TIPQAWEBVIEW>;
GRANT SELECT ON APPS.FND_DOCUMENTS_A TO <TIPQAWEBVIEW>;

-------

set echo off;
Spool off;

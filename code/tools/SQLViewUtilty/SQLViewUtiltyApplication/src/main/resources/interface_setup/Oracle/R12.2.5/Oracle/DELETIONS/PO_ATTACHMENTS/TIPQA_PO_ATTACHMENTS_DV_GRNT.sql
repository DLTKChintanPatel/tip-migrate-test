/*
  TIPQA ORACLE R12.2.5 Script
  Version 16.02
  Copyright (C) TIP Technologies, Inc. 1989-2022
  
  Description:
	Grant necessary privs to TIPQA user on the Oracle MRP system for PO Attachments.
*/

spool TIPQA_PO_ATTACHMENTS_DV_GRNT.log
set echo on;
  
--connect apps/apps;

GRANT SELECT ON APPS.FND_ATTACHED_DOCUMENTS_A TO <TIPQAWEBVIEW>;
GRANT SELECT ON APPS.FND_DOCUMENTS_A TO <TIPQAWEBVIEW>;

-------

set echo off;
Spool off;

/*
  TIPQA ORACLE R12.2.5 Script
  Version 16.02
  Copyright (C) TIP Technologies, Inc. 1989-2022
  
  Description:
	Grant necessary privs to TIPQA user on the Oracle MRP system for WO BOM Comp.
*/

spool TIPQA_WOBOM_DV_GRNT.log
set echo on;
  
--connect system;

/* Need system login to give the grants for audit (_A) tables */
GRANT SELECT ON APPS.WIP_REQUIREMENT_OPERATIO_A TO <TIPQAWEBVIEW>;

set echo off;
Spool off;

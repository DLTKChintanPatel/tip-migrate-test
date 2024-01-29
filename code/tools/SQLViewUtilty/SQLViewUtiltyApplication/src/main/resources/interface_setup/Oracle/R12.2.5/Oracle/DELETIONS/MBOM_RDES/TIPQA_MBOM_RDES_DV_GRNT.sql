/*
  TIPQA ORACLE R12.2.5 Script
  Version 16.02
  Copyright (C) TIP Technologies, Inc. 1989-2022
  
  Description:
	Grant necessary privs to TIPQA user on the Oracle MRP system for MBOM Ref Desig.
*/

spool TIPQA_MBOM_RDES_DV_GRNT.log
set echo on;
  
--connect system;

/* Need system login to give the grants for audit (_A) tables */
GRANT SELECT ON APPS.BOM_REFERENCE_DESIGNATOR_A TO <TIPQAWEBVIEW>;

set echo off;
Spool off;

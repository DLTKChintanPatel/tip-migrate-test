/*
  TIPQA ORACLE R12.2.5 Script
  Grant necessary privs to TIPQA user on the Oracle MRP system for MBOM Ref Desig.
  Copyright (C) TIP Technologies, Inc. 1989-2020

  Generated via SqlViewUtility on 4/28/2020
  Version 7.10.13.153

  Description:
  mob 2/17/2020 #39285: Changed all the Oracle table schema references to APPS to make TIPQA-Oracle views EBS compliant.
  mob 1/31/2018 #35433: Add grants for the tables used in TIPQA_MBOM_RDES_DV.

*/

spool TIPQA_MBOM_RDES_DV_GRNT.log
set echo on;
  
--connect system;

/* Need system login to give the grants for audit (_A) tables */
GRANT SELECT ON APPS.BOM_REFERENCE_DESIGNATOR_A TO <TIPQAWEBVIEW>;

set echo off;
Spool off;

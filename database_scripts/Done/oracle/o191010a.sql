/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 10/10/2019
   versions: 10.0.0.06
      issue: TQ-1152
       desc: Add STEP_ORDER column to STG_BOM_LOWER table. 
*/

	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	ALTER TABLE STG_BOM_LOWER ADD STEP_ORDER NUMBER(10,0);

	Insert Into SQL_UPDATE values ('o191010a', '10.0.0.06', SYSDATE, SYSDATE);

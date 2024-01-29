/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 9/26/2019
   versions: 10.0.0.06
      issue: 
       desc: Correct numbering of the sequence
 New Fields: 
   
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190930a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
if @res = 1
Begin
  PRINT 'skipped ' + @filename 
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	Update G_OPERATION Set PLAN_NUMBER = 0 Where PLAN_NUMBER IS NULL;
	Update G_OPERATION Set PLAN_REVISION = 0 Where PLAN_REVISION IS NULL;
	Update G_OPERATION_HIST Set PLAN_NUMBER = 0 Where PLAN_NUMBER IS NULL;
	Update G_OPERATION_HIST Set PLAN_REVISION = 0 Where PLAN_REVISION IS NULL;
	Update G_OPERATION_EXT Set PLAN_NUMBER = 0 Where PLAN_NUMBER IS NULL;
	Update G_OPERATION_EXT Set PLAN_REVISION = 0 Where PLAN_REVISION IS NULL;
	Update G_WORK_ORDERS Set PLAN_NUMBER = 0 Where PLAN_NUMBER IS NULL;
	Update G_WORK_ORDERS Set PLAN_REVISION = 0 Where PLAN_REVISION IS NULL;
	Update G_ROUTE_CODE Set PLAN_NUMBER = 0 Where PLAN_NUMBER IS NULL;
	Update G_ROUTE_CODE Set PLAN_REVISION = 0 Where PLAN_REVISION IS NULL;
	Update G_OPERATION_TO_SN_DEFECT Set PLAN_NUMBER = 0 Where PLAN_NUMBER IS NULL;
	Update G_OPERATION_TO_SN_DEFECT Set PLAN_REVISION = 0 Where PLAN_REVISION IS NULL;
	Update G_OPERATION_TO_SKILL Set PLAN_NUMBER = 0 Where PLAN_NUMBER IS NULL;
	Update G_OPERATION_TO_SKILL Set PLAN_REVISION = 0 Where PLAN_REVISION IS NULL;
	Update G_ROUTE_OPERATION_STEPS Set PLAN_NUMBER = 0 Where PLAN_NUMBER IS NULL;
	Update G_ROUTE_OPERATION_STEPS Set PLAN_REVISION = 0 Where PLAN_REVISION IS NULL;
	Update SN_SPEC_INSTRUCTIONS_EXT Set PLAN_NUMBER = 0 Where PLAN_NUMBER IS NULL;
	Update SN_SPEC_INSTRUCTIONS_EXT Set PLAN_REVISION = 0 Where PLAN_REVISION IS NULL;

	IF COL_LENGTH('G_OPERATION','PLAN_NUMBER') IS NOT NULL Alter Table G_OPERATION alter column PLAN_NUMBER NUMERIC(10, 0) NOT NULL;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_OPERATION'
    AND column_name = 'PLAN_NUMBER' AND column_default is NULL)
	 Alter Table G_OPERATION add default(0) for PLAN_NUMBER;
	IF COL_LENGTH('G_OPERATION','PLAN_REVISION') IS NOT NULL Alter Table G_OPERATION alter column PLAN_REVISION NUMERIC(10, 0) NOT NULL;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_OPERATION'
    AND column_name = 'PLAN_REVISION' AND column_default is NULL)
	 Alter Table G_OPERATION add default(0) for PLAN_REVISION;
	IF COL_LENGTH('G_OPERATION_HIST','PLAN_NUMBER') IS NOT NULL Alter Table G_OPERATION_HIST alter column PLAN_NUMBER NUMERIC(10, 0) NOT NULL;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_OPERATION_HIST'
    AND column_name = 'PLAN_NUMBER' AND column_default is NULL)
	 Alter Table G_OPERATION_HIST add default(0) for PLAN_NUMBER;	
	IF COL_LENGTH('G_OPERATION_HIST','PLAN_REVISION') IS NOT NULL  Alter Table G_OPERATION_HIST alter column PLAN_REVISION NUMERIC(10, 0) NOT NULL;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_OPERATION_HIST'
    AND column_name = 'PLAN_REVISION' AND column_default is NULL)
	 Alter Table G_OPERATION_HIST add default(0) for PLAN_REVISION;
	IF COL_LENGTH('G_OPERATION_EXT','PLAN_NUMBER') IS NOT NULL Alter Table G_OPERATION_EXT alter column PLAN_NUMBER NUMERIC(10, 0) NOT NULL;
    IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_OPERATION_EXT'
    AND column_name = 'PLAN_NUMBER' AND column_default is NULL)
	 Alter Table G_OPERATION_EXT add default(0) for PLAN_NUMBER;	
	IF COL_LENGTH('G_OPERATION_EXT','PLAN_REVISION') IS NOT NULL Alter Table G_OPERATION_EXT alter column PLAN_REVISION NUMERIC(10, 0) NOT NULL;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_OPERATION_EXT'
    AND column_name = 'PLAN_REVISION' AND column_default is NULL)
	 Alter Table G_OPERATION_EXT add default(0) for PLAN_REVISION;
	IF COL_LENGTH('G_WORK_ORDERS','PLAN_NUMBER') IS NOT NULL alter table G_WORK_ORDERS alter column PLAN_NUMBER NUMERIC(10, 0) NOT NULL;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_WORK_ORDERS'
    AND column_name = 'PLAN_NUMBER' AND column_default is NULL)
	 Alter Table G_WORK_ORDERS add default(0) for PLAN_NUMBER;
	IF COL_LENGTH('G_WORK_ORDERS','PLAN_REVISION') IS NOT NULL alter table G_WORK_ORDERS alter column PLAN_REVISION NUMERIC(10, 0) NOT NULL;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_WORK_ORDERS'
    AND column_name = 'PLAN_REVISION' AND column_default is NULL)
	 Alter Table G_WORK_ORDERS add default(0) for PLAN_REVISION;
	IF COL_LENGTH('G_ROUTE_CODE','PLAN_NUMBER') IS NOT NULL alter table G_ROUTE_CODE alter column PLAN_NUMBER NUMERIC(10, 0) NOT NULL;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_ROUTE_CODE'
    AND column_name = 'PLAN_NUMBER' AND column_default is NULL)
	 Alter Table G_ROUTE_CODE add default(0) for PLAN_NUMBER;
	IF COL_LENGTH('G_ROUTE_CODE','PLAN_REVISION') IS NOT NULL alter table G_ROUTE_CODE alter column PLAN_REVISION NUMERIC(10, 0) NOT NULL;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_ROUTE_CODE'
    AND column_name = 'PLAN_REVISION' AND column_default is NULL)
	 Alter Table G_ROUTE_CODE add default(0) for PLAN_REVISION;
	IF COL_LENGTH('G_OPERATION_TO_SN_DEFECT','PLAN_NUMBER') IS NOT NULL alter table G_OPERATION_TO_SN_DEFECT alter column PLAN_NUMBER NUMERIC(10, 0) NOT NULL;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_OPERATION_TO_SN_DEFECT'
    AND column_name = 'PLAN_NUMBER' AND column_default is NULL)
	 Alter Table G_OPERATION_TO_SN_DEFECT add default(0) for PLAN_NUMBER;
	IF COL_LENGTH('G_OPERATION_TO_SN_DEFECT','PLAN_REVISION') IS NOT NULL alter table G_OPERATION_TO_SN_DEFECT alter column PLAN_REVISION NUMERIC(10, 0) NOT NULL;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_OPERATION_TO_SN_DEFECT'
    AND column_name = 'PLAN_REVISION' AND column_default is NULL)
	 Alter Table G_OPERATION_TO_SN_DEFECT add default(0) for PLAN_REVISION;
	IF COL_LENGTH('G_OPERATION_TO_SKILL','PLAN_NUMBER') IS NOT NULL alter table G_OPERATION_TO_SKILL alter column PLAN_NUMBER NUMERIC(10, 0) NOT NULL;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_OPERATION_TO_SKILL'
    AND column_name = 'PLAN_NUMBER' AND column_default is NULL)
	 Alter Table G_OPERATION_TO_SKILL add default(0) for PLAN_NUMBER;
	IF COL_LENGTH('G_OPERATION_TO_SKILL','PLAN_REVISION') IS NOT NULL alter table G_OPERATION_TO_SKILL alter column PLAN_REVISION NUMERIC(10, 0) NOT NULL;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_OPERATION_TO_SKILL'
    AND column_name = 'PLAN_REVISION' AND column_default is NULL)
	 Alter Table G_OPERATION_TO_SKILL add default(0) for PLAN_REVISION;
	IF COL_LENGTH('G_ROUTE_OPERATION_STEPS','PLAN_NUMBER') IS NOT NULL alter table G_ROUTE_OPERATION_STEPS alter column PLAN_NUMBER NUMERIC(10, 0) NOT NULL;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_ROUTE_OPERATION_STEPS'
    AND column_name = 'PLAN_NUMBER' AND column_default is NULL)
	 Alter Table G_ROUTE_OPERATION_STEPS add default(0) for PLAN_NUMBER;
	IF COL_LENGTH('G_ROUTE_OPERATION_STEPS','PLAN_REVISION') IS NOT NULL alter table G_ROUTE_OPERATION_STEPS alter column PLAN_REVISION NUMERIC(10, 0) NOT NULL;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_ROUTE_OPERATION_STEPS'
    AND column_name = 'PLAN_REVISION' AND column_default is NULL)
	 Alter Table G_ROUTE_OPERATION_STEPS add default(0) for PLAN_REVISION;
	IF COL_LENGTH('SN_SPEC_INSTRUCTIONS_EXT','PLAN_NUMBER') IS NOT NULL alter table SN_SPEC_INSTRUCTIONS_EXT alter column PLAN_NUMBER NUMERIC(10, 0) NOT NULL;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'SN_SPEC_INSTRUCTIONS_EXT'
    AND column_name = 'PLAN_NUMBER' AND column_default is NULL)
	 Alter Table SN_SPEC_INSTRUCTIONS_EXT add default(0) for PLAN_NUMBER;
	IF COL_LENGTH('SN_SPEC_INSTRUCTIONS_EXT','PLAN_REVISION') IS NOT NULL alter table SN_SPEC_INSTRUCTIONS_EXT alter column PLAN_REVISION NUMERIC(10, 0) NOT NULL;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'SN_SPEC_INSTRUCTIONS_EXT'
    AND column_name = 'PLAN_REVISION' AND column_default is NULL)
	 Alter Table SN_SPEC_INSTRUCTIONS_EXT add default(0) for PLAN_REVISION;

  if Not exists (select * from sysindexes where name = 'GOPERATION001')
    create unique index GOPERATION001 on G_OPERATION(OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION, BUSINESS_UNIT);
  if Not exists (select * from sysindexes where name = 'G_OPERATION_HIST001')
    create unique index G_OPERATION_HIST001 on G_OPERATION_HIST(OPERATION_CODE, REVISION, PLAN_NUMBER, PLAN_REVISION, BUSINESS_UNIT);
  if Not exists (select * from sysindexes where name = 'G_OPERATION_TO_SKILL001')
    CREATE UNIQUE INDEX G_OPERATION_TO_SKILL001 ON G_OPERATION_TO_SKILL (OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION, SKILL_LEVEL, BUSINESS_UNIT);
  if Not exists (select * from sysindexes where name = 'G_OPERATION_TO_SN_DEFECT001')
    CREATE UNIQUE INDEX G_OPERATION_TO_SN_DEFECT001 ON G_OPERATION_TO_SN_DEFECT (OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION, DEFECTCODE, BUSINESS_UNIT);

  -- DELETE THE CONSTRAINT FIRST  -BEGINS
        DECLARE @cname  NVARCHAR(128);
        DECLARE constraint_cur CURSOR
          FOR select o.name constraint_name
          from sys.sysconstraints c 
          join sys.objects o ON o.object_id = c.constid
          where c.id = object_id('G_OPERATION_EXT')
          and o.name = 'G_OPERATION_EXT_PK'
              
        OPEN constraint_cur;
        
        FETCH NEXT FROM constraint_cur INTO @cname;
        
        WHILE @@FETCH_STATUS = 0
        BEGIN
          EXEC('ALTER TABLE G_OPERATION_EXT DROP CONSTRAINT ' + @cname);
        
          FETCH NEXT FROM constraint_cur INTO @cname;
        END;
        
        CLOSE constraint_cur;
		DEALLOCATE constraint_cur;
        -- DELETE THE CONSTRAINT FIRST  -ENDS
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190930a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'G_OPERATION_EXT')
    Alter Table G_OPERATION_EXT Add Constraint G_OPERATION_EXT_PK Primary Key (OPERATION_CODE, REVISION, PLAN_NUMBER, PLAN_REVISION, BUSINESS_UNIT);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

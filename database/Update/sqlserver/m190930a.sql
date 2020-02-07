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

	Alter Table G_OPERATION alter column PLAN_NUMBER NUMERIC(10, 0) NOT NULL;
	Alter Table G_OPERATION add default(0) for PLAN_NUMBER;
	Alter Table G_OPERATION alter column PLAN_REVISION NUMERIC(10, 0) NOT NULL;
	Alter Table G_OPERATION add default(0) for PLAN_REVISION;
	Alter Table G_OPERATION_HIST alter column PLAN_NUMBER NUMERIC(10, 0) NOT NULL;
    Alter Table G_OPERATION_HIST add default(0) for PLAN_NUMBER;	
	Alter Table G_OPERATION_HIST alter column PLAN_REVISION NUMERIC(10, 0) NOT NULL;
	Alter Table G_OPERATION_HIST add default(0) for PLAN_REVISION;
	Alter Table G_OPERATION_EXT alter column PLAN_NUMBER NUMERIC(10, 0) NOT NULL;
    Alter Table G_OPERATION_EXT add default(0) for PLAN_NUMBER;	
	Alter Table G_OPERATION_EXT alter column PLAN_REVISION NUMERIC(10, 0) NOT NULL;
	Alter Table G_OPERATION_EXT add default(0) for PLAN_REVISION;
	alter table G_WORK_ORDERS alter column PLAN_NUMBER NUMERIC(10, 0) NOT NULL;
	Alter Table G_WORK_ORDERS add default(0) for PLAN_NUMBER;
	alter table G_WORK_ORDERS alter column PLAN_REVISION NUMERIC(10, 0) NOT NULL;
	Alter Table G_WORK_ORDERS add default(0) for PLAN_REVISION;
	alter table G_ROUTE_CODE alter column PLAN_NUMBER NUMERIC(10, 0) NOT NULL;
	Alter Table G_ROUTE_CODE add default(0) for PLAN_NUMBER;
	alter table G_ROUTE_CODE alter column PLAN_REVISION NUMERIC(10, 0) NOT NULL;
	Alter Table G_ROUTE_CODE add default(0) for PLAN_REVISION;
	alter table G_OPERATION_TO_SN_DEFECT alter column PLAN_NUMBER NUMERIC(10, 0) NOT NULL;
	Alter Table G_OPERATION_TO_SN_DEFECT add default(0) for PLAN_NUMBER;
	alter table G_OPERATION_TO_SN_DEFECT alter column PLAN_REVISION NUMERIC(10, 0) NOT NULL;
	Alter Table G_OPERATION_TO_SN_DEFECT add default(0) for PLAN_REVISION;
	alter table G_OPERATION_TO_SKILL alter column PLAN_NUMBER NUMERIC(10, 0) NOT NULL;
	Alter Table G_OPERATION_TO_SKILL add default(0) for PLAN_NUMBER;
	alter table G_OPERATION_TO_SKILL alter column PLAN_REVISION NUMERIC(10, 0) NOT NULL;
	Alter Table G_OPERATION_TO_SKILL add default(0) for PLAN_REVISION;
	alter table G_ROUTE_OPERATION_STEPS alter column PLAN_NUMBER NUMERIC(10, 0) NOT NULL;
	Alter Table G_ROUTE_OPERATION_STEPS add default(0) for PLAN_NUMBER;
	alter table G_ROUTE_OPERATION_STEPS alter column PLAN_REVISION NUMERIC(10, 0) NOT NULL;
	Alter Table G_ROUTE_OPERATION_STEPS add default(0) for PLAN_REVISION;
	alter table SN_SPEC_INSTRUCTIONS_EXT alter column PLAN_NUMBER NUMERIC(10, 0) NOT NULL;
	Alter Table SN_SPEC_INSTRUCTIONS_EXT add default(0) for PLAN_NUMBER;
	alter table SN_SPEC_INSTRUCTIONS_EXT alter column PLAN_REVISION NUMERIC(10, 0) NOT NULL;
	Alter Table SN_SPEC_INSTRUCTIONS_EXT add default(0) for PLAN_REVISION;

  if Not exists (select * from sysindexes where name = 'GOPERATION001')
    create unique index GOPERATION001 on G_OPERATION(OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION, BUSINESS_UNIT);
  if Not exists (select * from sysindexes where name = 'G_OPERATION_HIST001')
    create unique index G_OPERATION_HIST001 on G_OPERATION_HIST(OPERATION_CODE, REVISION, PLAN_NUMBER, PLAN_REVISION, BUSINESS_UNIT);
  if Not exists (select * from sysindexes where name = 'G_OPERATION_TO_SKILL001')
    CREATE UNIQUE INDEX G_OPERATION_TO_SKILL001 ON G_OPERATION_TO_SKILL (OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION, SKILL_LEVEL, BUSINESS_UNIT);
  if Not exists (select * from sysindexes where name = 'G_OPERATION_TO_SN_DEFECT001')
    CREATE UNIQUE INDEX G_OPERATION_TO_SN_DEFECT001 ON G_OPERATION_TO_SN_DEFECT (OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION, DEFECTCODE, BUSINESS_UNIT);

  if exists (select * from information_schema.table_constraints where constraint_name = 'G_OPERATION_EXT_PK')
    Alter Table G_OPERATION_EXT Drop Constraint G_OPERATION_EXT_PK;
	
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

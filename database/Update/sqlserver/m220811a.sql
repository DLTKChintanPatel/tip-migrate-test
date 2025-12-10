/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 08/11/2022
   versions: 10.0.0.17
      issue: TWJ-8276
       desc: Create Index G_WORK_ORDER_OPERATION_STEPS6, SN_CUSTOM_DATA003 and reorder columns on index SNSETUP001
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220811a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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

	-- Conditional logic for renamed column: ROUTE_REV → AUDIT_TRAIL_REVISION
	DECLARE @useNewColumnNames bit = 0;
	IF COL_LENGTH('G_WORK_ORDER_OPERATION_STEPS', 'AUDIT_TRAIL_REVISION') IS NOT NULL
		SET @useNewColumnNames = 1;

    set @ex = dbo.indexExists('G_WORK_ORDER_OPERATION_STEPS', 'G_WORK_ORDER_OPERATION_STEPS6');
	if @ex < 1
	begin
		IF @useNewColumnNames = 1
			CREATE INDEX G_WORK_ORDER_OPERATION_STEPS6
			ON G_WORK_ORDER_OPERATION_STEPS(BUSINESS_UNIT, WORK_ORDER, STEP_ORDER, STEP_ORDER_SUB, STEP_ORDER_DESC, AUDIT_TRAIL_REVISION);
		ELSE
			CREATE INDEX G_WORK_ORDER_OPERATION_STEPS6
			ON G_WORK_ORDER_OPERATION_STEPS(BUSINESS_UNIT, WORK_ORDER, STEP_ORDER, STEP_ORDER_SUB, STEP_ORDER_DESC, ROUTE_REV);
	end;

    set @ex = dbo.indexExists('SN_CUSTOM_DATA', 'SN_CUSTOM_DATA003');
	if @ex < 1
	begin
	    CREATE INDEX SN_CUSTOM_DATA003
		ON SN_CUSTOM_DATA (BUSINESS_UNIT, SNSN)
	end;
	
	set @ex = dbo.indexExists('SN_SETUP', 'SNSETUP001');
	if @ex > 0
	begin
	    DROP INDEX SNSETUP001
		ON SN_SETUP
	end;
	
	
	set @ex = dbo.indexExists('SN_SETUP', 'SNSETUP001');
	if @ex < 1
	begin
	    CREATE UNIQUE INDEX SNSETUP001
		ON SN_SETUP (BUSINESS_UNIT, SNSETUP_SN)
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	execute update_end_step @p_update_filename = @filename;
end

go

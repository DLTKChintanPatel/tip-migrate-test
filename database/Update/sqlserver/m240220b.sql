/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 02/20/2024
   versions: 10.18
   issue: 2020073
   desc:  script to fix indexes
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm240220b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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
	
    -- AM_OBJ_COMMENTS
	set @ex = dbo.indexExists('AM_OBJ_COMMENTS', 'AM_OBJ_COMMENTS002');
	if @ex >= 1
	begin
	    DROP INDEX AM_OBJ_COMMENTS002 ON AM_OBJ_COMMENTS;
	end;
    
	set @ex = dbo.indexExists('AM_OBJ_COMMENTS', 'AM_OBJ_COMMENTS002');
    if @ex < 1
    begin
		CREATE INDEX AM_OBJ_COMMENTS002 ON AM_OBJ_COMMENTS ( BUSINESS_UNIT, R_STATUS );
    end;

    -- DM_TYPE_EXT_HIST
	set @cnt = dbo.columnExists('DM_TYPE_EXT_HIST', 'REQUIRE_COMPLETE_CM');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault DM_TYPE_EXT_HIST, REQUIRE_COMPLETE_CM;
		ALTER TABLE DM_TYPE_EXT_HIST ADD DEFAULT 'F' FOR REQUIRE_COMPLETE_CM;
    end;

    -- G_DEPARTMENTS
    set @cnt = dbo.columnExists('G_DEPARTMENTS', 'HOST_MRP_TYPE');
    if @cnt > 0
	begin
	    execute tipsp_RemoveDefault G_DEPARTMENTS, HOST_MRP_TYPE;
		ALTER TABLE G_DEPARTMENTS ADD DEFAULT NULL FOR HOST_MRP_TYPE;
    end;

    -- OP_CRIT_REQ_TOOLS
	set @ex = dbo.indexExists('OP_CRIT_REQ_TOOLS', 'OP_CRIT_REQ_TOOLS001');
	if @ex >= 1
	begin
	    DROP INDEX OP_CRIT_REQ_TOOLS001 ON OP_CRIT_REQ_TOOLS;
	end;

	set @ex = dbo.indexExists('OP_CRIT_REQ_TOOLS', 'OP_CRIT_REQ_TOOLS001');
    if @ex < 1
    begin
		CREATE INDEX OP_CRIT_REQ_TOOLS001 ON OP_CRIT_REQ_TOOLS ( BUSINESS_UNIT, OPERATION_CODE );
    end;

    -- OPERATION_TIME_LAPSE_DATA
	set @ex = dbo.indexExists('OPERATION_TIME_LAPSE_DATA', 'OPERATION_TIME_LAPSE_DATA001');
	if @ex >= 1
	begin
	    DROP INDEX OPERATION_TIME_LAPSE_DATA001 ON OPERATION_TIME_LAPSE_DATA;
	end;

	set @ex = dbo.indexExists('OPERATION_TIME_LAPSE_DATA', 'OPERATION_TIME_LAPSE_DATA001');
    if @ex < 1
    begin
		CREATE INDEX OPERATION_TIME_LAPSE_DATA001 ON OPERATION_TIME_LAPSE_DATA ( G_OPERATION_PK, G_UI_ELEMENT_PK, MODULE_PK, OP_CODE_REVISION );
    end;
   
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
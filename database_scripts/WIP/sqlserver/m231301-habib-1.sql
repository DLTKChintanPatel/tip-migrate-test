/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 10/11/2023
   versions: 10.17.1
   issue: 2019372
   desc:  Add index in IP_SKIP_LOT_AUDIT table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm231301h'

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

    --AC_ID_ASSOCIATION
	set @ex = dbo.indexExists('AC_ID_ASSOCIATION', 'AC_ID_ASSOCIATION002');
	if @ex > 0
	begin
        DROP INDEX AC_ID_ASSOCIATION002 ON AC_ID_ASSOCIATION;
	end;
    SET @ex = dbo.indexExists('AC_ID_ASSOCIATION', 'AC_ID_ASSOCIATION002');
    IF @ex < 1
    BEGIN
        CREATE INDEX AC_ID_ASSOCIATION002 ON AC_ID_ASSOCIATION (LOGINID);
    END;


    --AC_ID_ASSOCIATION_AUDIT
	set @ex = dbo.indexExists('AC_ID_ASSOCIATION_AUDIT', 'AC_ID_ASSOCIATION_AUDIT002');
	if @ex > 0
	begin
        DROP INDEX AC_ID_ASSOCIATION_AUDIT002 ON AC_ID_ASSOCIATION_AUDIT;
	end;
    SET @ex = dbo.indexExists('AC_ID_ASSOCIATION_AUDIT', 'AC_ID_ASSOCIATION_AUDIT002');
    IF @ex < 1
    BEGIN
        CREATE INDEX AC_ID_ASSOCIATION_AUDIT002 ON AC_ID_ASSOCIATION_AUDIT (LOGINID);
    END;


    --AM_CUSTOM_DATA
	set @ex = dbo.indexExists('AM_CUSTOM_DATA', 'AM_CUSTOM_DATA001');
	if @ex > 0
	begin
        DROP INDEX AM_CUSTOM_DATA001 ON AM_CUSTOM_DATA;
	end;
    SET @ex = dbo.indexExists('AM_CUSTOM_DATA', 'AM_CUSTOM_DATA001');
    IF @ex < 1
    BEGIN
        CREATE INDEX AM_CUSTOM_DATA001 ON AM_CUSTOM_DATA (BUSINESS_UNIT, AMSN, ELEMENT_ID, SCREEN_NAME, REVISION);
    END;


    --CM_APPROVALS
	set @ex = dbo.indexExists('CM_APPROVALS', 'CM_APPROVALS001');
	if @ex > 0
	begin
        DROP INDEX CM_APPROVALS001 ON CM_APPROVALS;
	end;
    SET @ex = dbo.indexExists('CM_APPROVALS', 'CM_APPROVALS001');
    IF @ex < 1
    BEGIN
        CREATE UNIQUE INDEX CM_APPROVALS001 ON CM_APPROVALS ( CM_TYPE, GROUP_ID, LOCATE_CODE, BUSINESS_UNIT );
    END;


    --CM_TYPE_TASK_PLAN_TMPLT
	set @ex = dbo.indexExists('CM_TYPE_TASK_PLAN_TMPLT', 'CM_TYPE_TASK_PLAN_TMPLT001');
	if @ex > 0
	begin
        DROP INDEX CM_TYPE_TASK_PLAN_TMPLT001 ON CM_TYPE_TASK_PLAN_TMPLT;
	end;
    SET @ex = dbo.indexExists('CM_TYPE_TASK_PLAN_TMPLT', 'CM_TYPE_TASK_PLAN_TMPLT001');
    IF @ex < 1
    BEGIN
        CREATE UNIQUE INDEX CM_TYPE_TASK_PLAN_TMPLT001 ON CM_TYPE_TASK_PLAN_TMPLT ( CM_TYPE, TEMPLATE_NAME, BUSINESS_UNIT );
    END;


    --CM_TYPE_RPT_TYPE_REL
	set @ex = dbo.indexExists('CM_TYPE_RPT_TYPE_REL', 'CM_TYPE_RPT_TYPE_REL001');
	if @ex > 0
	begin
        DROP INDEX CM_TYPE_RPT_TYPE_REL001 ON CM_TYPE_RPT_TYPE_REL;
	end;
    SET @ex = dbo.indexExists('CM_TYPE_RPT_TYPE_REL', 'CM_TYPE_RPT_TYPE_REL001');
    IF @ex < 1
    BEGIN
        CREATE UNIQUE INDEX CM_TYPE_RPT_TYPE_REL001 ON CM_TYPE_RPT_TYPE_REL ( CM_TYPE, CM_RPT_TYPE, BUSINESS_UNIT );
    END;

    
    --EXTERNAL_CLOCK_DATA
	set @ex = dbo.indexExists('EXTERNAL_CLOCK_DATA', 'EXTERNAL_CLOCK_DATA_PK');
	if @ex < 1
	begin
	    CREATE UNIQUE INDEX EXTERNAL_CLOCK_DATA_PK ON EXTERNAL_CLOCK_DATA (EXTERNAL_CLOCK_DATA_PK);
	end;


    --IP_SKIP_LOT
	set @ex = dbo.indexExists('IP_SKIP_LOT', 'IP_SKIP_LOT001');
	if @ex < 1
	begin
	    CREATE INDEX IP_SKIP_LOT001 ON IP_SKIP_LOT (PART_GROUP, BUSINESS_UNIT);
	end;

    set @ex = dbo.indexExists('IP_SKIP_LOT', 'IP_SKIP_LOT002');
	if @ex < 1
	begin
	    CREATE INDEX IP_SKIP_LOT002 ON IP_SKIP_LOT (PART_NUMBER, PART_REVISION, OPERATION_CODE, BUSINESS_UNIT);
	end;


	--IP_SKIP_LOT_AUDIT
	set @ex = dbo.indexExists('IP_SKIP_LOT_AUDIT', 'IP_SKIP_LOT_AUDIT1');
	if @ex < 1
	begin
	    CREATE INDEX IP_SKIP_LOT_AUDIT1 ON IP_SKIP_LOT_AUDIT (PART_GROUP, REVISION, BUSINESS_UNIT);
	end;

    set @ex = dbo.indexExists('IP_SKIP_LOT_AUDIT', 'IP_SKIP_LOT_AUDIT2');
	if @ex < 1
	begin
	    CREATE INDEX IP_SKIP_LOT_AUDIT2 ON IP_SKIP_LOT_AUDIT (PART_NUMBER, PART_REVISION, OPERATION_CODE, REVISION, BUSINESS_UNIT);
	end;
	
	

   
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
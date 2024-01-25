/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
   mods by: Enosis Solutions
   date: 10/11/2023
   versions: 10.17.1
   issue: 2019372
   desc:  Setting default value to column.
*/

DECLARE @filename varchar(10)
select @filename = 'm231011c'
DECLARE @res int

DECLARE @cnt int

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.17.1';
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

    set @cnt = dbo.columnExists('SR_SETUP', 'INCLUDE_DPMO_CALC');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'SR_SETUP' and column_name = 'INCLUDE_DPMO_CALC' and column_default is not null))
                begin
                    ALTER TABLE SR_SETUP ADD DEFAULT ('F') FOR INCLUDE_DPMO_CALC;
                end;
        end;
		
	set @cnt = dbo.columnExists('SN_BOM_LOWER', 'TRACE_BY_SERIAL_NUMBER');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'SN_BOM_LOWER' and column_name = 'TRACE_BY_SERIAL_NUMBER' and column_default is not null))
                begin
                    ALTER TABLE SN_BOM_LOWER ADD DEFAULT ('F') FOR TRACE_BY_SERIAL_NUMBER;
                end;
        end;

    set @cnt = dbo.columnExists('SN_BOM_LOWER', 'TRACE_BY_LOT_CODE');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'SN_BOM_LOWER' and column_name = 'TRACE_BY_LOT_CODE' and column_default is not null))
                begin
                    ALTER TABLE SN_BOM_LOWER ADD DEFAULT ('F') FOR TRACE_BY_LOT_CODE;
                end;
        end;

	set @cnt = dbo.columnExists('SN_BOM_LOWER', 'TRACE_BY_DATE_CODE');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'SN_BOM_LOWER' and column_name = 'TRACE_BY_DATE_CODE' and column_default is not null))
                begin
                    ALTER TABLE SN_BOM_LOWER ADD DEFAULT ('F') FOR TRACE_BY_DATE_CODE;
                end;
        end;
		
	set @cnt = dbo.columnExists('SN_BOM_LOWER', 'TRACE_BY_RECEIVER_NUMBER');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'SN_BOM_LOWER' and column_name = 'TRACE_BY_RECEIVER_NUMBER' and column_default is not null))
                begin
                    ALTER TABLE SN_BOM_LOWER ADD DEFAULT ('F') FOR TRACE_BY_RECEIVER_NUMBER;
                end;
        end;

	set @cnt = dbo.columnExists('SN_BOM_LOWER', 'TRACE_BY_HEAT_CODE');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'SN_BOM_LOWER' and column_name = 'TRACE_BY_HEAT_CODE' and column_default is not null))
                begin
                    ALTER TABLE SN_BOM_LOWER ADD DEFAULT ('F') FOR TRACE_BY_HEAT_CODE;
                end;
        end;

	set @cnt = dbo.columnExists('SN_BOM_LOWER', 'LL_COMPONENT_RELEASE');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'SN_BOM_LOWER' and column_name = 'LL_COMPONENT_RELEASE' and column_default is not null))
                begin
                    ALTER TABLE SN_BOM_LOWER ADD DEFAULT ('T') FOR LL_COMPONENT_RELEASE;
                end;
        end;	

	set @cnt = dbo.columnExists('SN_BOM_LOWER', 'TRACE_BY_UID');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'SN_BOM_LOWER' and column_name = 'TRACE_BY_UID' and column_default is not null))
                begin
                    ALTER TABLE SN_BOM_LOWER ADD DEFAULT ('F') FOR TRACE_BY_UID;
                end;
        end;	
		
	set @cnt = dbo.columnExists('SN_BOM_LOWER', 'TRACE_BY_WORK_ORDER');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'SN_BOM_LOWER' and column_name = 'TRACE_BY_WORK_ORDER' and column_default is not null))
                begin
                    ALTER TABLE SN_BOM_LOWER ADD DEFAULT ('F') FOR TRACE_BY_WORK_ORDER;
                end;
        end;	
		
	
	set @cnt = dbo.columnExists('SN_BOM_LOWER', 'TRACE_BY_SHELF_LIFE');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'SN_BOM_LOWER' and column_name = 'TRACE_BY_SHELF_LIFE' and column_default is not null))
                begin
                    ALTER TABLE SN_BOM_LOWER ADD DEFAULT ('F') FOR TRACE_BY_SHELF_LIFE;
                end;
        end;	
	
	set @cnt = dbo.columnExists('SN_BOM_LOWER', 'TIME_CONTROLLED_ITEM');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'SN_BOM_LOWER' and column_name = 'TIME_CONTROLLED_ITEM' and column_default is not null))
                begin
                    ALTER TABLE SN_BOM_LOWER ADD DEFAULT ('F') FOR TIME_CONTROLLED_ITEM;
                end;
        end;	
	
	set @cnt = dbo.columnExists('SN_BOM_LOWER', 'SOFTWARE_REQUIRED');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'SN_BOM_LOWER' and column_name = 'SOFTWARE_REQUIRED' and column_default is not null))
                begin
                    ALTER TABLE SN_BOM_LOWER ADD DEFAULT ('F') FOR SOFTWARE_REQUIRED;
                end;
        end;
	
	set @cnt = dbo.columnExists('SN_BOM_LOWER', 'ITEM_TYPE');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'SN_BOM_LOWER' and column_name = 'ITEM_TYPE' and column_default is not null))
                begin
                    ALTER TABLE SN_BOM_LOWER ADD DEFAULT ('F') FOR ITEM_TYPE;
                end;
        end;
	
	set @cnt = dbo.columnExists('SN_BOM_LOWER', 'SOFTWARE_TYPE');
    if @cnt > 0
        begin
            if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'SN_BOM_LOWER' and column_name = 'SOFTWARE_TYPE' and column_default is not null))
                begin
                    ALTER TABLE SN_BOM_LOWER ADD DEFAULT ('F') FOR SOFTWARE_TYPE;
                end;
        end;
		
		
	SET @cnt = dbo.indexExists('STG_RECEIVER_DATES', 'STG_RECEIVER_DATES_PK');
    IF @cnt < 1
    BEGIN
        CREATE UNIQUE INDEX STG_RECEIVER_DATES_PK ON STG_RECEIVER_DATES (STG_RECEIVER_DATES_ID);
    END;
		
    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
execute update_end_step @p_update_filename = @filename;
end
go
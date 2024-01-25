/*
 * 
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 10/10/2023
   versions: 10.17.1
      issue: 2019372
       desc: Setting default value to columns in STG_SPECIFIC_CRITERIA, AM_TYPE and STG_SN_CONFIG tables;
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm231010f'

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
	
	-- TABLE: STG_SPECIFIC_CRITERIA, Setting default value to column PERCENT_QTY
    set @cnt = dbo.columnExists('STG_SPECIFIC_CRITERIA', 'PERCENT_QTY');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'STG_SPECIFIC_CRITERIA' and column_name = 'PERCENT_QTY' and column_default is not null))
		begin
			ALTER TABLE STG_SPECIFIC_CRITERIA  ADD DEFAULT (100) FOR PERCENT_QTY;
		end;
	end;

	-- TABLE: AM_TYPE, Setting default value to column AM_TYPE_KEY
	set @cnt = dbo.columnExists('AM_TYPE', 'AM_TYPE_KEY');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'AM_TYPE' and column_name = 'AM_TYPE_KEY' and column_default is not null))
		begin
			ALTER TABLE AM_TYPE  ADD DEFAULT (0) FOR AM_TYPE_KEY;
		end;
	end;

	/* TABLE : STG_SN_CONFIG, Setting default value to columns  
            TRACE_BY_HEAT_CODE,
			TRACE_BY_TRACE_CODE,
			TRACE_BY_SERIAL_NUMBER,
			TRACE_BY_LOT_CODE,
			TRACE_BY_DATE_CODE,
			TRACE_BY_RECEIVER_NUMBER,
			TRACE_BY_SHELF_LIFE,
			TRACE_BY_UID and
			TRACE_BY_WORK_ORDER.
	*/
	set @cnt = dbo.columnExists('STG_SN_CONFIG', 'TRACE_BY_HEAT_CODE');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'STG_SN_CONFIG' and column_name = 'TRACE_BY_HEAT_CODE' and column_default is not null))
		begin
			ALTER TABLE STG_SN_CONFIG  ADD DEFAULT ('F') FOR TRACE_BY_HEAT_CODE;
		end;
	end;
	
	set @cnt = dbo.columnExists('STG_SN_CONFIG', 'TRACE_BY_TRACE_CODE');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'STG_SN_CONFIG' and column_name = 'TRACE_BY_TRACE_CODE' and column_default is not null))
		begin
			ALTER TABLE STG_SN_CONFIG  ADD DEFAULT ('F') FOR TRACE_BY_TRACE_CODE;
		end;
	end;
	
	set @cnt = dbo.columnExists('STG_SN_CONFIG', 'TRACE_BY_SERIAL_NUMBER');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'STG_SN_CONFIG' and column_name = 'TRACE_BY_SERIAL_NUMBER' and column_default is not null))
		begin
			ALTER TABLE STG_SN_CONFIG  ADD DEFAULT ('F') FOR TRACE_BY_SERIAL_NUMBER;
		end;
	end;

	set @cnt = dbo.columnExists('STG_SN_CONFIG', 'TRACE_BY_LOT_CODE');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'STG_SN_CONFIG' and column_name = 'TRACE_BY_LOT_CODE' and column_default is not null))
		begin
			ALTER TABLE STG_SN_CONFIG  ADD DEFAULT ('F') FOR TRACE_BY_LOT_CODE;
		end;
	end;

	set @cnt = dbo.columnExists('STG_SN_CONFIG', 'TRACE_BY_DATE_CODE');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'STG_SN_CONFIG' and column_name = 'TRACE_BY_DATE_CODE' and column_default is not null))
		begin
			ALTER TABLE STG_SN_CONFIG  ADD DEFAULT ('F') FOR TRACE_BY_DATE_CODE;
		end;
	end;

	set @cnt = dbo.columnExists('STG_SN_CONFIG', 'TRACE_BY_RECEIVER_NUMBER');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'STG_SN_CONFIG' and column_name = 'TRACE_BY_RECEIVER_NUMBER' and column_default is not null))
		begin
			ALTER TABLE STG_SN_CONFIG  ADD DEFAULT ('F') FOR TRACE_BY_RECEIVER_NUMBER;
		end;
	end;

	set @cnt = dbo.columnExists('STG_SN_CONFIG', 'TRACE_BY_SHELF_LIFE');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'STG_SN_CONFIG' and column_name = 'TRACE_BY_SHELF_LIFE' and column_default is not null))
		begin
			ALTER TABLE STG_SN_CONFIG  ADD DEFAULT ('F') FOR TRACE_BY_SHELF_LIFE;
		end;
	end;
	
	set @cnt = dbo.columnExists('STG_SN_CONFIG', 'TRACE_BY_UID');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'STG_SN_CONFIG' and column_name = 'TRACE_BY_UID' and column_default is not null))
		begin
			ALTER TABLE STG_SN_CONFIG  ADD DEFAULT ('F') FOR TRACE_BY_UID;
		end;
	end;
	
	set @cnt = dbo.columnExists('STG_SN_CONFIG', 'TRACE_BY_WORK_ORDER');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'STG_SN_CONFIG' and column_name = 'TRACE_BY_WORK_ORDER' and column_default is not null))
		begin
			ALTER TABLE STG_SN_CONFIG  ADD DEFAULT ('F') FOR TRACE_BY_WORK_ORDER;
		end;
	end;

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
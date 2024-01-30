/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 10/10/2023
   versions: 10.17.1
      issue: 2019372
       desc: Setting default value to columns CAL_INT_OR_EXT, CAL_STANDARD, GT_STATUS_CODE, USE_AS_TST_STATION, R_STATUS, INV_LAST_ACCOUNTED of GT_MASTER table and updating length of COMM_CODE column of AM_RESULT table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm231010l'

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

    set @cnt = dbo.columnExists('GT_MASTER', 'CAL_INT_OR_EXT');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'GT_MASTER' and column_name = 'CAL_INT_OR_EXT' and column_default is not null))
		begin
			ALTER TABLE GT_MASTER ADD DEFAULT ('I') FOR CAL_INT_OR_EXT;
		end;
	end;

    set @cnt = dbo.columnExists('GT_MASTER', 'CAL_STANDARD');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'GT_MASTER' and column_name = 'CAL_STANDARD' and column_default is not null))
		begin
			ALTER TABLE GT_MASTER ADD DEFAULT ('F') FOR CAL_STANDARD;
		end;
	end;

    set @cnt = dbo.columnExists('GT_MASTER', 'GT_STATUS_CODE');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'GT_MASTER' and column_name = 'GT_STATUS_CODE' and column_default is not null))
		begin
			ALTER TABLE GT_MASTER ADD DEFAULT ('NEW') FOR GT_STATUS_CODE;
		end;
	end;

    set @cnt = dbo.columnExists('GT_MASTER', 'USE_AS_TST_STATION');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'GT_MASTER' and column_name = 'USE_AS_TST_STATION' and column_default is not null))
		begin
			ALTER TABLE GT_MASTER ADD DEFAULT ('F') FOR USE_AS_TST_STATION;
		end;
	end;

    set @cnt = dbo.columnExists('GT_MASTER', 'R_STATUS');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'GT_MASTER' and column_name = 'R_STATUS' and column_default is not null))
		begin
			ALTER TABLE GT_MASTER ADD DEFAULT ('A') FOR R_STATUS;
		end;
	end;

    set @cnt = dbo.columnExists('GT_MASTER', 'INV_LAST_ACCOUNTED');
	if @cnt > 0
	begin
       	if not (exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'GT_MASTER' and column_name = 'INV_LAST_ACCOUNTED' and column_default is not null))
		begin
			ALTER TABLE GT_MASTER ADD DEFAULT ('F') FOR INV_LAST_ACCOUNTED;
		end;
	end;

    set @cnt = dbo.columnExists('AM_RESULT', 'COMM_CODE');
	if @cnt > 0
	begin
		ALTER TABLE AM_RESULT ALTER COLUMN COMM_CODE NVARCHAR(81);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
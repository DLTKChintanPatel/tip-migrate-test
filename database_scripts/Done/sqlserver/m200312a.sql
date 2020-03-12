/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/03/2020
   versions: 10.0.0.11
      issue: TQ-1631
       desc: remove mtsn fields and add text fields in STG_NC_DETAIL
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200312a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.11';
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

	set @ex = dbo.columnExists('STG_NC_DETAIL', 'NCLINE_MTSN');
	if @ex > 0
	begin
		ALTER TABLE STG_NC_DETAIL DROP COLUMN  NCLINE_MTSN;
	end;

	set @ex = dbo.columnExists('STG_NC_DETAIL', 'CORRECT_MTSN');
	if @ex > 0
	begin
		ALTER TABLE STG_NC_DETAIL DROP COLUMN  CORRECT_MTSN;
	end;

	set @ex = dbo.columnExists('STG_NC_DETAIL', 'CAUSE_MTSN');
	if @ex > 0
	begin
		ALTER TABLE STG_NC_DETAIL DROP COLUMN  CAUSE_MTSN;
	end;

	set @ex = dbo.columnExists('STG_NC_DETAIL', 'DISP_MTSN');
	if @ex > 0
	begin
		ALTER TABLE STG_NC_DETAIL DROP COLUMN  DISP_MTSN;
	end;

	set @ex = dbo.columnExists('STG_NC_DETAIL', 'CLOSE_MTSN');
	if @ex > 0
	begin
		ALTER TABLE STG_NC_DETAIL DROP COLUMN  CLOSE_MTSN;
	end;
		
	set @ex = dbo.columnExists('STG_NC_DETAIL', 'NC_DESC');
	if @ex < 1
	begin
		ALTER TABLE STG_NC_DETAIL ADD NC_DESC NVARCHAR(MAX);
	end;

	set @ex = dbo.columnExists('STG_NC_DETAIL', 'CA_DESC');
	if @ex < 1
	begin
		ALTER TABLE STG_NC_DETAIL ADD CA_DESC NVARCHAR(MAX);
	end;

	set @ex = dbo.columnExists('STG_NC_DETAIL', 'CAUSE_DESC');
	if @ex < 1
	begin
		ALTER TABLE STG_NC_DETAIL ADD CAUSE_DESC NVARCHAR(MAX);
	end;

	set @ex = dbo.columnExists('STG_NC_DETAIL', 'DISP_DESC');
	if @ex < 1
	begin
		ALTER TABLE STG_NC_DETAIL ADD DISP_DESC NVARCHAR(MAX);
	end;

	set @ex = dbo.columnExists('STG_NC_DETAIL', 'CLS_COMMENT');
	if @ex < 1
	begin
		ALTER TABLE STG_NC_DETAIL ADD CLS_COMMENT NVARCHAR(MAX);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

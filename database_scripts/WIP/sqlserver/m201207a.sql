/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 12/07/2020
   versions: 10.0.0.15
      issue: TWJ-1712
       desc: Add columns in RI staging and base tables to support receiver data segement functionality
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201207a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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
	
	set @ex = dbo.columnExists('STG_RECEIVER', 'CUSTOM1');
	if @ex < 1
	begin
		ALTER TABLE STG_RECEIVER ADD CUSTOM1 NVARCHAR(50);
	end;
	
	set @ex = dbo.columnExists('STG_RECEIVER', 'CUSTOM2');
	if @ex < 1
	begin
		ALTER TABLE STG_RECEIVER ADD CUSTOM2 NVARCHAR(50)
	end;
	
	set @ex = dbo.columnExists('STG_RECEIVER', 'CUSTOM3');
	if @ex < 1
	begin
		ALTER TABLE STG_RECEIVER ADD CUSTOM3 NVARCHAR(50)
	end;
	
	set @ex = dbo.columnExists('STG_SERIAL_NUM', 'CUSTOM1');
	if @ex < 1
	begin
		ALTER TABLE STG_SERIAL_NUM ADD CUSTOM1 NVARCHAR(50);
	end;
	
	set @ex = dbo.columnExists('STG_SERIAL_NUM', 'CUSTOM2');
	if @ex < 1
	begin
		ALTER TABLE STG_SERIAL_NUM ADD CUSTOM2 NVARCHAR(50);
	end;
	
	set @ex = dbo.columnExists('STG_SERIAL_NUM', 'CUSTOM3');
	if @ex < 1
	begin
		ALTER TABLE STG_SERIAL_NUM ADD CUSTOM3 NVARCHAR(50);
	end;
	
	set @ex = dbo.columnExists('RI_TRANSACT', 'CUSTOM1');
	if @ex < 1
	begin
		ALTER TABLE RI_TRANSACT ADD CUSTOM1 NVARCHAR(50);
	end;
	
	set @ex = dbo.columnExists('RI_TRANSACT', 'CUSTOM2');
	if @ex < 1
	begin
		ALTER TABLE RI_TRANSACT ADD CUSTOM2 NVARCHAR(50);
	end;
	
	set @ex = dbo.columnExists('RI_TRANSACT', 'CUSTOM3');
	if @ex < 1
	begin
		ALTER TABLE RI_TRANSACT ADD CUSTOM3 NVARCHAR(50);
	end;
	
	set @ex = dbo.columnExists('RI_SETUP', 'CUSTOM1_LABEL');
	if @ex < 1
	begin
		ALTER TABLE RI_SETUP ADD CUSTOM1_LABEL NVARCHAR(50) DEFAULT 'CUSTOM 1' WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('RI_SETUP', 'CUSTOM2_LABEL');
	if @ex < 1
	begin
		ALTER TABLE RI_SETUP ADD CUSTOM2_LABEL NVARCHAR(50) DEFAULT 'CUSTOM 2' WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('RI_SETUP', 'CUSTOM3_LABEL');
	if @ex < 1
	begin
		ALTER TABLE RI_SETUP ADD CUSTOM3_LABEL NVARCHAR(50) DEFAULT 'CUSTOM 3' WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('RI_SETUP', 'CUSTOM1_LOCK');
	if @ex < 1
	begin
		ALTER TABLE RI_SETUP ADD CUSTOM1_LOCK NVARCHAR(1);
	end;
	
	set @ex = dbo.columnExists('RI_SETUP', 'CUSTOM2_LOCK');
	if @ex < 1
	begin
		ALTER TABLE RI_SETUP ADD CUSTOM2_LOCK NVARCHAR(1);
	end;
	
	set @ex = dbo.columnExists('RI_SETUP', 'CUSTOM3_LOCK');
	if @ex < 1
	begin
		ALTER TABLE RI_SETUP ADD CUSTOM3_LOCK NVARCHAR(1);
	end;
	

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
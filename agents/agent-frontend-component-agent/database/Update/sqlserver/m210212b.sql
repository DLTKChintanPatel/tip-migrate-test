/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 02/12/2021
   versions: 10.0.0.16
      issue: TWJ-3778
       desc: Droping Unnecessary Columns PO_DELIVERY_LOTS and PO_DELIVERY_PIECES From SR_SETUP and SR_SETUP_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210212b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	
	set @ex = dbo.columnExists('SR_SETUP', 'PO_DELIVERY_LOTS');
	if @ex > 0
	begin
		ALTER TABLE SR_SETUP DROP COLUMN PO_DELIVERY_LOTS;
	end;
	
	set @ex = dbo.columnExists('SR_SETUP', 'PO_DELIVERY_PIECES');
	if @ex > 0
	begin
		ALTER TABLE SR_SETUP DROP COLUMN PO_DELIVERY_PIECES;
	end;
	
	set @ex = dbo.columnExists('SR_SETUP_HIST', 'PO_DELIVERY_LOTS');
	if @ex > 0
	begin
		ALTER TABLE SR_SETUP_HIST DROP COLUMN PO_DELIVERY_LOTS;
	end;
	
	set @ex = dbo.columnExists('SR_SETUP_HIST', 'PO_DELIVERY_PIECES');
	if @ex > 0
	begin
		ALTER TABLE SR_SETUP_HIST DROP COLUMN PO_DELIVERY_PIECES;
	end;
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go





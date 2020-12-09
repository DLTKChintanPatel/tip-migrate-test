/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 06/17/2019
   versions: WEB
      issue: 
       desc: This adds a field to hold the ncnumber of the nonconform that this item was split off from.
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190614a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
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
	set @ex = dbo.columnExists('NONCONFORM', 'SPLIT_FROM_NC');
	if @ex < 1
	begin
		ALTER TABLE NONCONFORM ADD SPLIT_FROM_NC NVARCHAR(10);	
	end;
	
	set @ex = dbo.columnExists('NONCONFORM_HIST', 'SPLIT_FROM_NC');
	if @ex < 1
	begin
		ALTER TABLE NONCONFORM_HIST ADD SPLIT_FROM_NC NVARCHAR(10);	
	end;
    	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

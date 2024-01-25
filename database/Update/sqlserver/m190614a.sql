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
  IF COL_LENGTH('NONCONFORM','SPLIT_FROM_NC') IS NULL
    ALTER TABLE NONCONFORM ADD SPLIT_FROM_NC NVARCHAR(10);

  IF COL_LENGTH('NONCONFORM_HIST','SPLIT_FROM_NC') IS NULL
    ALTER TABLE NONCONFORM_HIST ADD SPLIT_FROM_NC NVARCHAR(10);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

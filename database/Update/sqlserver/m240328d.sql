/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 03/28/2024
   versions: 10.18.1
      issue: BUG 2101179
       desc: Increase the length of the SCHEMA_NAME column in the G_INTERFACE_PROFILE table to 128 characters  
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm240328d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18.1';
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

  set @ex = dbo.columnExists('G_INTERFACE_PROFILE', 'SCHEMA_NAME');
  if @ex > 0
	  begin
		    ALTER TABLE G_INTERFACE_PROFILE ALTER COLUMN SCHEMA_NAME nvarchar(128);
	  end;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

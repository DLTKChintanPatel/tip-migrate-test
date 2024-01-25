/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 05/31/2019
   versions: 
      issue: 
       desc: Request maximum description text limit be increased to 80 characters
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190531b'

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
  IF COL_LENGTH('CA_TASK_PLAN','CORRECT_LONG_DESC') IS NOT NULL
    ALTER TABLE CA_TASK_PLAN ALTER COLUMN CORRECT_LONG_DESC NVARCHAR(80);
  
  IF COL_LENGTH('CA_TASK_PLAN_HIST','CORRECT_LONG_DESC') IS NOT NULL
    ALTER TABLE CA_TASK_PLAN_HIST ALTER COLUMN CORRECT_LONG_DESC NVARCHAR(80);
  
  IF COL_LENGTH('CA_TASK_PLAN_TEMPLATE_LOWER','CORRECT_LONG_DESC') IS NOT NULL
    ALTER TABLE CA_TASK_PLAN_TEMPLATE_LOWER ALTER COLUMN CORRECT_LONG_DESC NVARCHAR(80);

  IF COL_LENGTH('G_HOST_VENDOR_PROCESS','PROCESS_DESC') IS NOT NULL
    ALTER TABLE G_HOST_VENDOR_PROCESS ALTER COLUMN PROCESS_DESC NVARCHAR(80);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

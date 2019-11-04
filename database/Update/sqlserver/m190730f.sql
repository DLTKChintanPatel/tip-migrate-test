/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/30/2019
   versions: WEB
      issue: 
       desc: Make fields nullable
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190730f'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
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
	ALTER TABLE STG_OPERATION ALTER COLUMN DEPARTMENT_CODE NVARCHAR(10) NULL;
	
	ALTER TABLE STG_OPERATION ALTER COLUMN DEPARTMENT_ID NUMERIC(10, 0) NULL;
	
	ALTER TABLE STG_OPERATION ALTER COLUMN STANDARD_OPERATION_ID NUMERIC(10, 0) NULL;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
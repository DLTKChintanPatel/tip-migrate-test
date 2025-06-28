/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/24/2019
   versions: WEB
      issue: TQ-360 
       desc: 
 New Fields: Make the following fields Nullable
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190724a'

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
    IF COL_LENGTH('STG_PROJECT','TASK_ID') IS NOT NULL
      ALTER TABLE STG_PROJECT ALTER COLUMN TASK_ID numeric(10, 0) NULL;

    IF COL_LENGTH('STG_PROJECT','TASK_NUMBER') IS NOT NULL
      ALTER TABLE STG_PROJECT ALTER COLUMN TASK_NUMBER nvarchar(30) NULL;

    IF COL_LENGTH('STG_PROJECT','TASK_NAME') IS NOT NULL
      ALTER TABLE STG_PROJECT ALTER COLUMN TASK_NAME nvarchar(60) NULL;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
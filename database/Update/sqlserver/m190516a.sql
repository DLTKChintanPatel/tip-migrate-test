/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/16/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: ALTER
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190516a'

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
  IF COL_LENGTH('G_MANUFACTURING_PLAN','ALTERNATE') IS NULL
    ALTER TABLE G_MANUFACTURING_PLAN ADD ALTERNATE nvarchar(10);
  IF COL_LENGTH('G_MANUFACTURING_PLAN_AUDIT','ALTERNATE') IS NULL
    ALTER TABLE G_MANUFACTURING_PLAN_AUDIT ADD ALTERNATE nvarchar(10);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

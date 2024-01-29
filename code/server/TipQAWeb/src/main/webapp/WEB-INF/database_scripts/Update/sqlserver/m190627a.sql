/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/27/2019
   versions: WEB
      issue: TQ-101
       desc: Modification of stage table for Repair order agent
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190627a'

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
	IF COL_LENGTH('STG_REPAIR_ORDER','WORK_ORDER') IS NOT NULL
	 alter table STG_REPAIR_ORDER alter column WORK_ORDER nvarchar(80) NULL;
	IF COL_LENGTH('STG_REPAIR_ORDER','HOST_MRP_TYPE') IS NOT NULL
     alter table STG_REPAIR_ORDER alter column HOST_MRP_TYPE nvarchar(12) NOT NULL;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_REPAIR_ORDER' 
	AND column_name = 'HOST_MRP_TYPE' AND column_default is NULL)
     ALTER TABLE STG_REPAIR_ORDER ADD DEFAULT('TIPQA') FOR HOST_MRP_TYPE;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

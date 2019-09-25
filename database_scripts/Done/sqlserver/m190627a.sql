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
	alter table STG_REPAIR_ORDER alter column WORK_ORDER nvarchar(80) NULL;
    alter table STG_REPAIR_ORDER alter column HOST_MRP_TYPE nvarchar(12) NOT NULL;
    ALTER TABLE STG_REPAIR_ORDER ADD DEFAULT('TIPQA') FOR HOST_MRP_TYPE;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

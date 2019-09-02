/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Riley
       date: 05/21/2019
   versions: 
      issue: 
       desc: Adding Date Revised and Revised By fields to GT code maintenance
*/
DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190521b'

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
	ALTER TABLE GT_FED_SUPPLY_CLASS ADD REVISED_BY nvarchar(8);
	
	ALTER TABLE GT_FED_SUPPLY_CLASS ADD DATE_REVISED datetime;
	  
	
	ALTER TABLE GT_INDUSTRIAL_SEC_CLASS ADD REVISED_BY nvarchar(8);
	
	ALTER TABLE GT_INDUSTRIAL_SEC_CLASS ADD DATE_REVISED datetime;
	  
	
	ALTER TABLE GT_INTERVAL ADD REVISED_BY nvarchar(8);
	
	ALTER TABLE GT_INTERVAL ADD DATE_REVISED datetime;
	  
	
	ALTER TABLE GT_COMM_CODE ADD REVISED_BY nvarchar(8);
	
	ALTER TABLE GT_COMM_CODE ADD DATE_REVISED datetime;
	  
	
	ALTER TABLE GT_REPAIR_CD ADD REVISED_BY nvarchar(8);
	
	ALTER TABLE GT_REPAIR_CD ADD DATE_REVISED datetime;
	  
	
	ALTER TABLE GT_LOCATION ADD REVISED_BY nvarchar(8);
	
	ALTER TABLE GT_LOCATION ADD DATE_REVISED datetime;
	 
	
	ALTER TABLE GT_TOOL_CLASS ADD REVISED_BY nvarchar(8);
	
	ALTER TABLE GT_TOOL_CLASS ADD DATE_REVISED datetime;
	  
	
	ALTER TABLE GT_CATEGORY ADD REVISED_BY nvarchar(8);
	
	ALTER TABLE GT_CATEGORY ADD DATE_REVISED datetime;
	  
	
	ALTER TABLE GT_TOOL_LIMITATIONS ADD REVISED_BY nvarchar(8);
	
	ALTER TABLE GT_TOOL_LIMITATIONS ADD DATE_REVISED datetime;
	  
	
	ALTER TABLE GT_TOOL_CRITICALITY ADD REVISED_BY nvarchar(8);
	
	ALTER TABLE GT_TOOL_CRITICALITY ADD DATE_REVISED datetime;
	  
	
	ALTER TABLE GT_STATUS ADD REVISED_BY nvarchar(8);
	
	ALTER TABLE GT_STATUS ADD DATE_REVISED datetime;
	
-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
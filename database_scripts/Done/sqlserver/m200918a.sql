/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Riley
       date: 09/18/2020
   versions: 10.0.0.15
      issue: TWJ-1320
       desc: Fast Find and Query Builder 'Contained in List' not always showing list of values - Module Code 	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200918a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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
	if Not exists (select * from Q_CHOICE where OP_ID = 328)
	  INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY ) VALUES (328, 1, 'O', 'Off'),(328, 2, 'A', 'Audit Module'),(328, 3, 'R', 'Receiving Inspection'),(328, 4, 'P','PO/PO Line')
	  
	if Not exists (select * from Q_OP_GROUP where NAME = 'dmModuleCode')
	  INSERT INTO Q_OP_GROUP (NAME, QUERY  ) VALUES ('dmModuleCode', null)

	if Not exists (select * from Q_OPERATION where ID = 328)
	  INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED ) VALUES (328, 'TEXT_CONTAINED_IN_LIST', 'dmModuleCode', 'col in (snip)', 'choicemulti', 'T');
	
	UPDATE Q_FIELD SET Q_OP_GROUP_NAME = 'dmModuleCode' WHERE ID = 411
	  
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 25/06/2019
   versions: 7.10.9
      issue: 
       desc:  
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190625a'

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
	if Not exists (select * from CONDITIONAL_OPERATION where ID = 'DAYREMAIN' AND OP_GROUP_NAME = 'tcmDate')
	 INSERT INTO CONDITIONAL_OPERATION (ID, OP_GROUP_NAME, DISPLAY_KEY, VALUE_TYPE, VALUE_ALLOWED) VALUES('DAYREMAIN', 'tcmDate', 'DAYS_REMAINING', 'number', 'T');

	if Not exists (select * from CONDITIONAL_OP_GROUP where NAME = 'tcmDate')
	 INSERT INTO CONDITIONAL_OP_GROUP (NAME) VALUES ('tcmDate');

	UPDATE CONDITIONAL_FIELD SET OP_GROUP_NAME = 'tcmDate' WHERE ID = 'shelfLifeExpirationDate' AND MODULE_TYPE = 'SN';

	UPDATE CONDITIONAL_FIELD SET OP_GROUP_NAME = 'tcmDate' WHERE ID = 'roomTemperatureExpirationDate' AND MODULE_TYPE = 'SN';
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

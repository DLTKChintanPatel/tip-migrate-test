/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/24/2019
   versions: 7.10.9
      issue: 
       desc: Added NC Fail Chain to query builder.
 New Fields: 	
*/
DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190524a'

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
	INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(806, 'FAIL_CHAIN', 'NC_FAIL_CHAIN_GROUP', 'text', 'NONCONFORM.NC_FAIL_CHAIN');
	INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES('NC', 806, 93, 'NC_FAIL_CHAIN_GROUP');
	INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('NC', 806, 16);
			   
	INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(807, 'FAIL_CHAIN_LEVEL', 'NC_FAIL_CHAIN_GROUP', 'number', 'NONCONFORM.NC_FAIL_CHAIN_LVL');
	INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES('NC', 807, 94, 'NC_FAIL_CHAIN_GROUP');
	INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('NC', 807, 17);
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
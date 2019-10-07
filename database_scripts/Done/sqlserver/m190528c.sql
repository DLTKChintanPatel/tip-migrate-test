/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/28/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: Add additional items for Query Builder
*/
DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190528c'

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
	INSERT INTO Q_OP_GROUP (NAME) VALUES('tcmInOut');

	INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES(302, 'EQUALS', 'tcmInOut', 'col = ''snip''', 'choice', 'T');

	INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY) VALUES(302, 1, 'IN', 'IN');

	INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY) VALUES(302, 2, 'OUT', 'OUT');

	UPDATE Q_FIELD SET DISPLAY_KEY='DATE_OF_TRANSACTION' WHERE GROUPING_KEY ='TCM_VIEW_TRANS_INFO_GROUP' AND DISPLAY_KEY = 'DATE_REVISED';
				
	INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(815, 'TRANSACTED_BY', 'TCM_VIEW_TRANS_INFO_GROUP', 'text', 'TCM_TRANSACTION.REVISED_BY');
	INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES('TCM_VIEW_TRANS', 815, 19, 'TCM_VIEW_TRANS_INFO_GROUP');

	INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(816, 'TRANSACTION_TYPE', 'TCM_VIEW_TRANS_INFO_GROUP', 'tcmInOut', 'TCM_TRANSACTION.STATUS_TYPE');
	INSERT INTO Q_TYPE_FIELDS(Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY) VALUES('TCM_VIEW_TRANS', 816, 20, 'TCM_VIEW_TRANS_INFO_GROUP');

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

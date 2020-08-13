/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 08/13/2020
   versions: 10.0.0.14
      issue: TWJ-554
       desc: Add CA and NC memo text search fields in QueryBuilder/QuickFind
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200813f'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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
	
	IF NOT EXISTS (SELECT * FROM Q_FIELD WHERE ID = 902)
	BEGIN
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
	  VALUES (902, 'CA_MEMO', 'CA_INFO_GROUP', 'text', 'SHAND_CA_MEMO', 'F');
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
	  VALUES ('CA', 902, 107, NULL, 'text', NULL, NULL);
	  INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
	  VALUES ('CA', 902, 17, NULL, NULL, NULL);
	END	  	  

	IF NOT EXISTS (SELECT * FROM Q_FIELD WHERE ID = 903)
	BEGIN
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
	  VALUES (903, 'NC_MEMO', 'NC_INFO_GROUP', 'text', 'SHAND_NC_MEMO', 'F');
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
	  VALUES ('NC', 903, 130, NULL, 'text', NULL, NULL);
	  INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
	  VALUES ('NC', 903, 21, NULL, NULL, NULL);
	END	  	  
			 
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

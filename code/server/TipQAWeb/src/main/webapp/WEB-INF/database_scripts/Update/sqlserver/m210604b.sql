/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 06/04/2021
   versions: 10.0.0.16
      issue: TWJ-5267 & TWJ-5258
       desc: NC: Add NCSN to Quick Find on Query Builder & CA: Add CASN to Quick Find on Query Builder
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm210604b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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


    if Not exists (select * from Q_FIELD where ID = 1172)
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(1172, 'NCSN', 'NC_INFO_GROUP', 'number', 'NONCONFORM.NCSN');
	if Not exists (select * from Q_TYPE_QUICKFIELD where Q_TYPE = 'NC' AND Q_FIELD_ID = 1172)
	  INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('NC', 1172, 4);
	if Not exists (select * from Q_TYPE_FIELDS where Q_TYPE = 'NC' AND Q_FIELD_ID = 1172)
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('NC', 1172, 131, NULL, NULL, NULL, NULL);
	  
	if Not exists (select * from Q_FIELD where ID = 1173)
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) VALUES(1173, 'CASN', 'CA_INFO_GROUP', 'number', 'CORRECT.CASN');
	if Not exists (select * from Q_TYPE_QUICKFIELD where Q_TYPE = 'CA' AND Q_FIELD_ID = 1173)
	  INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('CA', 1173, 3);
	if Not exists (select * from Q_TYPE_FIELDS where Q_TYPE = 'CA' AND Q_FIELD_ID = 1173)
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('CA', 1173, 108, NULL, NULL, NULL, NULL);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
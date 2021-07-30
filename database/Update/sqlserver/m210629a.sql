/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 06/29/2021
    versions: 10.0.0.16
      issue: TWJ-2268
       desc: Updating q_field insert for missing query field in GT Asset query due to id mismatch.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm210629a'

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
	
	select @cnt = count(1) from Q_FIELD where ID = 1248;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(1248, 'PO_LINE_NUMBER', 'SUPPLIER_CHECK_GROUP', 'number', 'SHAND_GTAT_PO_LINE_NUMBER', 'F');
	End;
	
	DELETE FROM Q_TYPE_FIELDS WHERE Q_FIELD_ID = 1245 AND Q_TYPE = 'GT_AT';
	
	select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_AT' and Q_FIELD_ID = 1248;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('GT_AT', 1248, 31);
	End;
	
	select @cnt = count(1) from Q_FIELD where ID = 1249;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(1249, 'PO_NUMBER', 'SUPPLIER_CHECK_GROUP', 'text', 'SHAND_GTAT_PO_NUMBER', 'T');
	End;
	
	DELETE FROM Q_TYPE_FIELDS WHERE Q_FIELD_ID = 1246 AND Q_TYPE = 'GT_AT';
	
	select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_AT' and Q_FIELD_ID = 1249;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, MODAL_NAME) VALUES('GT_AT', 1249, 32, 'poNumberFindForm');
	End;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
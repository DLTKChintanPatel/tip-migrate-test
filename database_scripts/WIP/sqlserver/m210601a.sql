/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 06/01/2021
    versions: 10.0.0.16
      issue: TWJ-2268
       desc: Adding new query builder field for GT Asset Transaction
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm210601a'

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
	
	select @cnt = count(1) from Q_FIELD where ID = 1046;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(1046, 'PO_LINE_NUMBER', 'SUPPLIER_CHECK_GROUP', 'number', 'SHAND_GTAT_PO_LINE_NUMBER', 'F');
	End;
	
	select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_AT' and Q_FIELD_ID = 1046;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('GT_AT', 1046, 41);
	End;
	
	select @cnt = count(1) from Q_FIELD where ID = 1047;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(1047, 'PO_NUMBER', 'SUPPLIER_CHECK_GROUP', 'text', 'SHAND_GTAT_PO_NUMBER', 'T');
	End;
	
	select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_AT' and Q_FIELD_ID = 1047;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, MODAL_NAME) VALUES('GT_AT', 1047, 42, 'poNumberFindForm');
	End;
	
	select @cnt = count(1) from Q_FIELD where ID = 1048;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(1048, 'PO_RELEASE_NUMBER', 'SUPPLIER_CHECK_GROUP', 'number', 'SHAND_GTAT_PO_RELEASE_NUM', 'F');
	End;
	
	select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_AT' and Q_FIELD_ID = 1048;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('GT_AT', 1048, 43);
	End;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 06/22/2021
    versions: 10.0.0.16
      issue: TWJ-2268
       desc: Adding new query builder field for GT Asset Transaction and update q_order of the query fields
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm210622b'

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
	
	select @cnt = count(1) from Q_FIELD where ID = 1175;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(1175, 'PO_LINE_NUMBER', 'SUPPLIER_CHECK_GROUP', 'number', 'SHAND_GTAT_PO_LINE_NUMBER', 'F');
	End;
	
	select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_AT' and Q_FIELD_ID = 1175;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('GT_AT', 1175, 31);
	End;
	
	select @cnt = count(1) from Q_FIELD where ID = 1176;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(1176, 'PO_NUMBER', 'SUPPLIER_CHECK_GROUP', 'text', 'SHAND_GTAT_PO_NUMBER', 'T');
	End;
	
	select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_AT' and Q_FIELD_ID = 1176;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, MODAL_NAME) VALUES('GT_AT', 1176, 32, 'poNumberFindForm');
	End;
	
	select @cnt = count(1) from Q_FIELD where ID = 1177;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(1177, 'PO_RELEASE_NUMBER', 'SUPPLIER_CHECK_GROUP', 'number', 'SHAND_GTAT_PO_RELEASE_NUM', 'F');
	End;
	
	select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'GT_AT' and Q_FIELD_ID = 1177;
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER) VALUES('GT_AT', 1177, 33);
	End;
	
	UPDATE Q_TYPE_FIELDS SET Q_ORDER = 34 WHERE Q_FIELD_ID = 643 AND Q_TYPE = 'GT_AT';
	UPDATE Q_TYPE_FIELDS SET Q_ORDER = 35 WHERE Q_FIELD_ID = 644 AND Q_TYPE = 'GT_AT';
	UPDATE Q_TYPE_FIELDS SET Q_ORDER = 36 WHERE Q_FIELD_ID = 645 AND Q_TYPE = 'GT_AT';
	UPDATE Q_TYPE_FIELDS SET Q_ORDER = 37 WHERE Q_FIELD_ID = 646 AND Q_TYPE = 'GT_AT';
	UPDATE Q_TYPE_FIELDS SET Q_ORDER = 38 WHERE Q_FIELD_ID = 647 AND Q_TYPE = 'GT_AT';
	UPDATE Q_TYPE_FIELDS SET Q_ORDER = 39 WHERE Q_FIELD_ID = 648 AND Q_TYPE = 'GT_AT';
	UPDATE Q_TYPE_FIELDS SET Q_ORDER = 40 WHERE Q_FIELD_ID = 649 AND Q_TYPE = 'GT_AT';
	UPDATE Q_TYPE_FIELDS SET Q_ORDER = 41 WHERE Q_FIELD_ID = 100226 AND Q_TYPE = 'GT_AT';
	UPDATE Q_TYPE_FIELDS SET Q_ORDER = 42 WHERE Q_FIELD_ID = 100118 AND Q_TYPE = 'GT_AT';
	UPDATE Q_TYPE_FIELDS SET Q_ORDER = 43 WHERE Q_FIELD_ID = 100209 AND Q_TYPE = 'GT_AT';
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
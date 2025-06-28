/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 07/15/2022
   versions: 10.0.0.17
      issue: TWJ-8055
       desc: Add new record in Q_FIELD, Q_TYPE_FIELDS, Q_TYPE_QUICKFIELD table
*/

DECLARE @filename varchar(10)
select @filename = 'm220715b'
DECLARE @res int

DECLARE @cnt int

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
	  SELECT @cnt = COUNT(1) FROM Q_FIELD WHERE ID = 1342;
    IF @cnt < 1
    BEGIN
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
      VALUES (1342, 'WORK_ORDER', 'TCM_VIEW_TRANS_INFO_GROUP', 'text', 'TCM_TRANSACTION.WORK_ORDER', 'T');
    END;
 
    SELECT @cnt = COUNT(1) FROM Q_TYPE_FIELDS WHERE Q_TYPE = 'TCM_VIEW_TRANS' AND Q_FIELD_ID = 1342;
    IF @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME )
      VALUES ('TCM_VIEW_TRANS', 1342, 21, 'TCM_VIEW_TRANS_INFO_GROUP', 'textfind', NULL, 'workOrderFindForm');
    End;
 
    SELECT @cnt = COUNT(1) FROM Q_TYPE_QUICKFIELD WHERE Q_TYPE = 'TCM_VIEW_TRANS' AND Q_FIELD_ID = 1342;
    IF @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('TCM_VIEW_TRANS', 1342, 6, 'textfind', NULL, 'workOrderFindForm');
    END;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
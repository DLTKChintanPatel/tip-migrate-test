/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 06/01/2022
   versions: 10.0.0.17
      issue: TWJ-7625
       desc: Add new Q_FIELD, Q_TYPE_FIELDS, Q_TYPE_QUICKFIELD for Work Order in View Transaction screen.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm220601e'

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

    select @cnt = count(1) from Q_FIELD where ID = 1342;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
      VALUES (1342, 'WORK_ORDER', 'TCM_VIEW_TRANS_INFO_GROUP', 'text', 'IM_MATERIAL_ALLOCATION.WORK_ORDER', 'T');
    End;

    select @cnt = count(1) from Q_TYPE_FIELDS where Q_TYPE = 'TCM_VIEW_TRANS' and Q_FIELD_ID = 1342;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME )
      VALUES ('TCM_VIEW_TRANS', 1342, 21, 'TCM_VIEW_TRANS_INFO_GROUP', 'textfind', NULL, 'workOrderFindForm');
    End;
	
	select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_TYPE = 'TCM_VIEW_TRANS' and q_field_id = 1342;
    if @cnt < 1
    BEGIN
        INSERT INTO Q_TYPE_QUICKFIELD
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
        VALUES('TCM_VIEW_TRANS', 1342, 6, 'textfind', NULL, 'workOrderFindForm');
    END;
	
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

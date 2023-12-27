/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 12/26/2023
   versions: 10.18
      issue: 2060889
       desc: TCM>View Transactions Query : Add new elements and update field's display name in Query Builder
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm231226c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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
	
	-- Remaining Handling Life Minutes --
	
	select @cnt = count(1) from q_field where id = 1422;
	if @cnt < 1
	BEGIN  
		insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (1422, 'REMAINING_HANDLING_LIFE_MINUTES', 'TCM_VIEW_TRANS_INFO_GROUP', 'number', 'TCM_TRANSACTION.REMAINING_HANDLING_LIFE_MINUTES');
	End;

	select @cnt = count(1) from q_type_fields where q_field_id = 1422 and q_type = 'TCM_VIEW_TRANS';
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('TCM_VIEW_TRANS', 1422, 26, NULL, NULL, NULL, NULL);
	End;
	
	-- Handling Life Expiration Date --
	
	select @cnt = count(1) from q_field where id = 1423;
	if @cnt < 1
	BEGIN  
		insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (1423, 'HANDLING_LIFE_EXPIRATION_DATE', 'TCM_VIEW_TRANS_INFO_GROUP', 'date', 'IM_MATERIAL_ALLOCATION.MAT_HANDLING_LIFE_EXP_DATE');
	End;

	select @cnt = count(1) from q_type_fields where q_field_id = 1423 and q_type = 'TCM_VIEW_TRANS';
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('TCM_VIEW_TRANS', 1423, 27, NULL, NULL, NULL, NULL);
	End;
	
	-- Mechanical Life Expiration Date --
	
	select @cnt = count(1) from q_field where id = 1424;
	if @cnt < 1
	BEGIN  
		insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (1424, 'MECHANICAL_LIFE_EXPIRATION_DATE', 'TCM_VIEW_TRANS_INFO_GROUP', 'date', 'TCM_TRANSACTION.ROOM_TEMP_EXPIRATION');
	End;

	select @cnt = count(1) from q_type_fields where q_field_id = 1424 and q_type = 'TCM_VIEW_TRANS';
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('TCM_VIEW_TRANS', 1424, 28, NULL, NULL, NULL, NULL);
	End;
	
	-- "Remaining Room Minutes" to be "Remaining Mechanical Life Minutes"
	
	UPDATE Q_FIELD
	SET DISPLAY_KEY = 'REMAINING_MECHANICAL_LIFE_MINUTES'
	WHERE ID = 779;
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
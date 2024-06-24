/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 01/04/2024
   versions: 10.18
      issue: 2060893
       desc: TCM>View Allocations Query : Add new elements and update field's display name in Query Builder
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm240104f'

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
	
	select @cnt = count(1) from q_field where id = 1425;
	if @cnt < 1
	BEGIN  
		insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (1425, 'REMAINING_HANDLING_LIFE_MINUTES', 'IM_VIEW_ALLOC_INFO_GROUP', 'number', 'IM_MATERIAL_ALLOCATION.REMAINING_HANDLING_LIFE_MINUTES');
	End;

	select @cnt = count(1) from q_type_fields where q_field_id = 1425 and q_type = 'IM_VIEW_ALLOC';
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('IM_VIEW_ALLOC', 1425, 36, NULL, NULL, NULL, NULL);
	End;
	
	-- Handling Life Expiration Date --
	
	select @cnt = count(1) from q_field where id = 1426;
	if @cnt < 1
	BEGIN  
		insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (1426, 'HANDLING_LIFE_EXPIRATION_DATE', 'IM_VIEW_ALLOC_INFO_GROUP', 'date', 'IM_MATERIAL_ALLOCATION.HANDLING_LIFE_EXPIRATION_DATE');
	End;

	select @cnt = count(1) from q_type_fields where q_field_id = 1426 and q_type = 'IM_VIEW_ALLOC';
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('IM_VIEW_ALLOC', 1426, 37, NULL, NULL, NULL, NULL);
	End;
	
	
	-- "Remaining Room Minutes" to be "Remaining Mechanical Life Minutes"
	
	UPDATE Q_FIELD
	SET DISPLAY_KEY = 'REMAINING_MECHANICAL_LIFE_MINUTES'
	WHERE ID = 800;
	
	
	-- Room Temperature Expiration Date ->  Mechanical Life Expiration Date --
	
	
	UPDATE Q_FIELD
	SET DISPLAY_KEY = 'MECHANICAL_LIFE_EXPIRATION_DATE'
	WHERE ID = 814;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
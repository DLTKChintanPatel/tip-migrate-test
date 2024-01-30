/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 01/04/2024
   versions: 10.18
      issue: 2062075
       desc: Add new Coditional Format Fields, add new Fields and rename Display Name in Query Builder Dropdown for Inventory Master
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm240104h'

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

	-- "Remaining Room Minutes" to be "Remaining Mechanical Life Minutes"
	
	UPDATE Q_FIELD
	SET DISPLAY_KEY = 'REMAINING_MECHANICAL_LIFE_MINUTES'
	WHERE ID = 764;

	-- Remaining Handling Life Minutes --
	
	select @cnt = count(1) from q_field where id = 1427;
	if @cnt < 1
	BEGIN  
		insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (1427, 'REMAINING_HANDLING_LIFE_MINUTES', 'TCM_INFO_GROUP', 'number', 'TCM_INVENTORY.REMAINING_HANDLING_LIFE_MINUTES');
	End;

	select @cnt = count(1) from q_type_fields where q_field_id = 1427 and q_type = 'TCM';
	if @cnt < 1
	BEGIN
	  insert into q_type_fields (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) values('TCM', 1427, 32, 'TCM_INFO_GROUP', NULL, NULL, NULL);
	End;

	-- Storage Life Expiration Date --
	
	select @cnt = count(1) from q_field where id = 1428;
	if @cnt < 1
	BEGIN  
		insert into q_field (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD) values (1428, 'STORAGE_LIFE_EXPIRATION_DATE', 'TCM_INFO_GROUP', 'date', 'TCM_INVENTORY.STORAGE_LIFE_EXPIRATION_DATE');
	End;

	select @cnt = count(1) from q_type_fields where q_field_id = 1428 and q_type = 'TCM';
	if @cnt < 1
	BEGIN
	  insert into q_type_fields (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) values ('TCM', 1428, 33, 'TCM_INFO_GROUP', NULL, NULL, NULL);
	End;

	-- Conditional Formatting --

	select @cnt = count(1) from conditional_field where id = 'storageLifeExpirationDate' and module_type = 'TCM_INVENTORY_MASTER';
	if @cnt < 1
	BEGIN
		insert into conditional_field (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) values ('storageLifeExpirationDate', 'TCM_INVENTORY_MASTER', 'STORAGE_LIFE_EXPIRATION_DATE', 3, 'tcmDate' );
	End;

    select @cnt = count(1) from conditional_field where id = 'remainingHandlingLifeMinutes' and module_type = 'TCM_INVENTORY_MASTER';
	if @cnt < 1
	BEGIN
		insert into conditional_field (ID, MODULE_TYPE, DISPLAY_KEY, DISPLAY_ORDER, OP_GROUP_NAME) values ('remainingHandlingLifeMinutes', 'TCM_INVENTORY_MASTER', 'REMAINING_HANDLING_LIFE_MINUTES', 4, 'numeric' );
	End;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
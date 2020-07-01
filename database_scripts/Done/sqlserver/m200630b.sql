/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: ENOSIS
   date: 06/30/2020
   versions: 10.0.0.13
   issue: TWJ-451
   desc: ADD PART_NUMBER_ANY for SM Query Builder
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm200630b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.13';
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

		select @cnt = count(1) from q_field where id = 899;
		if @cnt < 1
		BEGIN
			insert into Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) values (899, 'PART_NUMBER_ANY', 'PART_INFO_GROUP', 'text', 'SHAND_PART_NUMBER', 'T');
		End;

		select @cnt = count(1) from q_type_fields where q_field_id = 899 and q_type = 'SM';
		if @cnt < 1
		BEGIN
			insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values ('SM', 899, 47, NULL, 'textfind', NULL, 'partNumberFindForm');
		End;
		
		select @cnt = count(1) from q_type_quickfield where q_field_id = 899 and q_type = 'SM';
		if @cnt < 1
		BEGIN
			insert into Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) values ('SM', 899, 12,'textfind', NULL, 'partNumberFindForm');
		End;
		
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

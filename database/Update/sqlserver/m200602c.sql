/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Chintan
   date: 06/02/2020
   versions: 10.0.0.12
   issue: 40731
   desc: ADD CAUSE_CODE_NEW, CAUSE_CODE_WCA and CAUSE_CODE_WD for NC to quick find and query builder. Also rename display Key CAUSE_CODE to CASUE_CODE_ANY
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm200602c'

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

		select @cnt = count(1) from q_field where id = 896;
		if @cnt < 1
		BEGIN
			insert into Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) values (896, 'CAUSE_CODE_NEW', 'NC_LINE_GROUP', 'text', 'NCLINE.CAUSE_CODE', 'T');
		End;
		
		select @cnt = count(1) from q_field where id = 897;
		if @cnt < 1
		BEGIN
			insert into Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) values (897, 'CAUSE_CODE_WCA', 'NC_LINE_GROUP', 'text', 'NCLINE_C.CA_CODE', 'T');
		End;
		
		select @cnt = count(1) from q_field where id = 898;
		if @cnt < 1
		BEGIN
			insert into Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) values (898, 'CAUSE_CODE_WD', 'NC_LINE_GROUP', 'text', 'NCLINE_D.CAUSE_CODE', 'T');
		End;

        update Q_FIELD SET DISPLAY_KEY = 'CAUSE_CODE_ANY' where id = 240;
		
		select @cnt = count(1) from q_type_quickfield where q_field_id = 896 and q_type = 'NC';
		if @cnt < 1
		BEGIN
			insert into Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) values ('NC', 896, 18, 'textfind' , null, 'causeCodeFindForm');
		End;
		
		select @cnt = count(1) from q_type_quickfield where q_field_id = 897 and q_type = 'NC';
		if @cnt < 1
		BEGIN
			insert into Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) values ('NC', 897, 19, 'textfind' , null, 'causeCodeFindForm');
		End;
		
		select @cnt = count(1) from q_type_quickfield where q_field_id = 898 and q_type = 'NC';
		if @cnt < 1
		BEGIN
			insert into Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) values ('NC', 898, 20, 'textfind' , null, 'causeCodeFindForm');
		End;
		
		select @cnt = count(1) from q_type_fields where q_field_id = 896 and q_type = 'NC';
		if @cnt < 1
		BEGIN
			insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('NC', 896, 121, null, 'textfind', null, 'causeCodeFindForm');
		End;
		
		select @cnt = count(1) from q_type_fields where q_field_id = 897 and q_type = 'NC';
		if @cnt < 1
		BEGIN
			insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('NC', 897, 122, null, 'textfind', null, 'causeCodeFindForm');
		End;
		
		select @cnt = count(1) from q_type_fields where q_field_id = 898 and q_type = 'NC';
		if @cnt < 1
		BEGIN
			insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('NC', 898, 123, null, 'textfind', null, 'causeCodeFindForm');
		End;

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

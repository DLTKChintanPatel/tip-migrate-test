/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/30/2020
   versions: 10.0.0.13
      issue: TWJ-455
       desc: add CH_TYPE values in Query Builder
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @cnt int
select @filename = 'm200630a'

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

	select @cnt = count(1) from q_field where id = 441;
	if @cnt = 1
	BEGIN
		update q_field set q_op_group_name = 'chType' where id = 441;
	END;

	select @cnt = count(1) from q_operation where id = '318';
	if @cnt < 1
	BEGIN
		insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed)
			values ('318', 'WHICH_IS_BLANK', 'chType', '(col is null or col = '''')', 'text', 'F');
	END;

	select @cnt = count(1) from q_operation where id = '319';
	if @cnt < 1
	BEGIN
		insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed)
			values ('319', 'TEXT_CONTAINED_IN_LIST', 'chType', 'col in (snip)', 'choicemulti', 'T');
	END;

	select @cnt = count(1) from q_op_group where name = 'chType';
	if @cnt < 1
	BEGIN
	  insert into q_op_group (name, query) 
			values ( 'chType', 'select ch_type as "VAL" from ch_type where business_unit in ( :buList ) and r_status = ''A'' order by ch_type');
	End;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
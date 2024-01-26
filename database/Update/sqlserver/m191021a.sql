DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191021a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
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
	delete from q_operation where id in (252,253);

	insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values ('252', 'WHICH_IS_BLANK', 'subTierType', '(col is null or col = '''')', 'text', 'F');

	insert into q_operation (id, display_key, q_op_group_name, template, value_type, value_allowed) values ('253', 'TEXT_CONTAINED_IN_LIST', 'subTierType', 'col in (snip)', 'choicemulti', 'T');
	
	execute update_end_step @p_update_filename = @filename;
end
go




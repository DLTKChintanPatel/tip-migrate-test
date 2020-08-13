/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 08/13/2020
   versions: 10.0.0.14
      issue: TWJ-554
       desc: Update CA and NC memo text search fields in QueryBuilder/QuickFind
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @cnt int
select @filename = 'm200813g'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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
	
	UPDATE Q_FIELD SET Q_OP_GROUP_NAME = 'fulltext' WHERE ID = 902;

	UPDATE Q_FIELD SET Q_OP_GROUP_NAME = 'fulltext' WHERE ID = 903;

	select @cnt = count(1) from q_operation where id = 57;
	if @cnt < 1
	BEGIN
		INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED)
		VALUES (57, 'TEXT_WHICH_CONTAINS', 'fulltext', 'col like ''%snip%''', 'text', 'T');
	End;

	select @cnt = count(1) from q_op_group where name = 'fulltext';
	if @cnt < 1
	BEGIN
		INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('fulltext', NULL);
	End;
			 
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

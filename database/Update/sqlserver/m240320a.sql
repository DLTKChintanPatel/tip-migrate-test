/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 03/20/2024
   versions: 10.19.1
   issue: 1979600
   desc: Added Assigned To in Quick find of NC.
*/
DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm240320a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19.1';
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
	
	select @cnt = count(1) from Q_TYPE_QUICKFIELD where q_field_id = 119 and q_type = 'NC';
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_QUICKFIELD(Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MODAL_NAME) VALUES('NC', 119, 27, 'textfind', 'approvalFindForm');
	End;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K.
       date: 03/07/2020
   versions: 10.0.0.11
      issue: 39649
       desc: update for existing fields in query builder 'Approved By'
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200307a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.11';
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

	update q_type_fields
	set q_op_group_name = 'textfind', modal_name = 'approvalFindForm'
	where q_field_id in (42, 133, 297);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
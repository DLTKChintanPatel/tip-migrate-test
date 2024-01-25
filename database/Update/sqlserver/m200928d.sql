/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K.
       date: 09/28/2020
   versions: 10.0.0.15
      issue: TWJ-1701
       desc: Add Assigned To to the quickfind for Receiving Inspection
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200928d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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

	select @ex = count(1) from q_type_quickfield where q_type = 'RI' and q_field_id = 342;
	if @ex < 1
	begin
		insert into q_type_quickfield (q_type, q_field_id, q_order, q_op_group_name, modal_name) values('RI', 342, 4, 'textfind', 'approvalFindForm');
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

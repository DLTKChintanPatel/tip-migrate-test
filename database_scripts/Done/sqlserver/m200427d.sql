/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K.
       date: 04/27/2020
   versions: 10.0.0.12
      issue: 40571
       desc: add part number as quickfind for CA
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm200427d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.12';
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
	
	select @cnt = count(1) from Q_TYPE_QUICKFIELD where Q_FIELD_ID = 67 and Q_TYPE = 'CA';
	if @cnt < 1
	BEGIN
	  insert into q_type_quickfield  (q_type, q_field_id, q_order, q_op_group_name, modal_name) 
		values ('CA', 67, 16, 'textfind', 'partNumberFindForm');
	End;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

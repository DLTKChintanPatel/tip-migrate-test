/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Niraj
       date: 11/22/2019
   versions: 10.0.0.08
      issue: 38318
       desc: put the Skill Level at first position in query builder quick find
 New Fields:
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191122a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.08';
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
	update q_type_quickfield
	set q_order = 1
	where q_type = 'TM_CLS'
	and q_field_id = 672;
	
	update q_type_quickfield
	set q_order = 2
	where q_type = 'TM_CLS'
	and q_field_id = 670;
	
	update q_type_quickfield
	set q_order = 3
	where q_type = 'TM_CLS'
	and q_field_id = 671;
	
	execute update_end_step @p_update_filename = @filename;
end
go

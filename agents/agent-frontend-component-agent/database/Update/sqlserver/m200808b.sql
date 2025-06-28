/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K.
       date: 08/08/2020
   versions: 10.0.0.14
      issue: TWJ-804
       desc: add find form for skills and instructor (Personnel) for class scheduling
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200808b'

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
    
        update q_type_quickfield
        set q_op_group_name = 'textfind', modal_name = 'instructorFindForm'
        where q_type = 'TM_CLS' and q_field_id = 678;
        
        update q_type_fields
        set q_op_group_name = 'textfind', modal_name = 'instructorFindForm'
        where q_type = 'TM_CLS' and q_field_id = 678;
        
        update q_type_quickfield
        set q_op_group_name = 'textfind', modal_name = 'skillLevelFindForm'
        where q_type = 'TM_CLS' and q_field_id = 672;
        
        update q_type_quickfield
        set q_op_group_name = 'textfind', modal_name = 'skillLevelFindForm'
        where q_type = 'TM_CLS' and q_field_id = 672;
    
    
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

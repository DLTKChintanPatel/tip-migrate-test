/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Paul K.
   date: 06/09/2020
   versions: 10.0.0.13
   issue: TWJ-334
   desc: Add Project to SFE_TI query builder
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm200609a'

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
    --            Put all SQL statements here
    -- ----------------------------------------------------------------------


       select @cnt = count(1) from q_type_fields where q_field_id = 170 and q_type = 'SFE_TI';
       if @cnt < 1
       BEGIN
         Iinsert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) 
         values('SFE_TI', 170, 175, 'SFE_WO_GROUP', 'textfind', null, 'projectFindForm');
       End;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

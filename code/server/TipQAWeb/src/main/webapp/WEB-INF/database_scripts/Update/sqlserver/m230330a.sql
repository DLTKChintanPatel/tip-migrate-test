/*
   Quality Database ModIfication SQL Script
   Copyright (C) Deltek + TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 03/30/2023
   versions: 10.0.0.17
      issue: TWJ-9542
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm230330a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
	
	select @cnt = count(1) from q_type_quickfield where q_field_id = 566 and q_type = 'GT_AT';
	if @cnt < 1
	BEGIN
	  INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES ('GT_AT', 566, 5, 'textfind', NULL, 'locationFindForm');
	End;

    

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 08/24/2021
   versions: 10.0.0.16
      issue: TWJ-832
       desc: Moving Task - Assigned To to the Quick Find
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm210824c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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

	DELETE FROM Q_TYPE_FIELDS WHERE Q_FIELD_ID = 1141;

	select @cnt = count(1) from q_type_quickfield where q_type = 'FME' and q_field_id = 1141;
    if @cnt < 1
    BEGIN
      INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
	  VALUES ('FME', 1141, 44, 'textfind', NULL, 'approvalFindForm');
    END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
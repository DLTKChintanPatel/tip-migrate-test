/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Chintan
       date: 02/14/2020
   versions: 10.0.0.10
      issue: 39658
       desc: Change findform in Assigned To and Task Assigned To
*/
DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200214i'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.10';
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
	-- Assigned To
	UPDATE Q_TYPE_FIELDS
	SET Q_OP_GROUP_NAME = 'textfind', MODAL_NAME = 'approvalFindForm'
	WHERE Q_FIELD_ID IN (33, 49, 119, 144, 342, 393);

	UPDATE Q_TYPE_QUICKFIELD
	SET Q_OP_GROUP_NAME = 'textfind', MODAL_NAME = 'approvalFindForm'
	WHERE Q_FIELD_ID IN (33, 49, 393);
	
	-- Task Assigned To
	UPDATE Q_TYPE_FIELDS
	SET Q_OP_GROUP_NAME = 'textfind', MODAL_NAME = 'approvalFindForm'
	WHERE Q_FIELD_ID IN (840, 841);
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

	

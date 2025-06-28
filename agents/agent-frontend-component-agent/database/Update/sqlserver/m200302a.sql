/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Niraj Patel
       date: 03/02/2020
      issue: 39944
       desc: Added find form for Category Code and Keyword in DM query
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200302a'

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
	
	UPDATE Q_TYPE_QUICKFIELD
	SET Q_OP_GROUP_NAME = 'textfind', MODAL_NAME = 'dmCategoryFindForm'
	WHERE Q_FIELD_ID = 401;
	
	UPDATE Q_TYPE_FIELDS
	SET Q_OP_GROUP_NAME = 'textfind', MODAL_NAME = 'dmCategoryFindForm'
	WHERE Q_FIELD_ID = 401;
	
	UPDATE Q_TYPE_QUICKFIELD
	SET Q_OP_GROUP_NAME = 'textfind', MODAL_NAME = 'keywordFindForm'
	WHERE Q_FIELD_ID = 409;
	
	UPDATE Q_TYPE_FIELDS
	SET Q_OP_GROUP_NAME = 'textfind', MODAL_NAME = 'keywordFindForm'
	WHERE Q_FIELD_ID = 409;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go


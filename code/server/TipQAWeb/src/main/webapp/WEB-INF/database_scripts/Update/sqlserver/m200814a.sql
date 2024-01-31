/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 08/14/2020
   versions: 10.0.0.14
      issue: TWJ-554
       desc: Update CA and NC memo text search fields in QueryBuilder/QuickFind
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @cnt int
select @filename = 'm200814a'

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
	
	UPDATE Q_TYPE_FIELDS SET Q_OP_GROUP_NAME = 'fulltext' WHERE Q_FIELD_ID = 902;

	UPDATE Q_TYPE_FIELDS SET Q_OP_GROUP_NAME = 'fulltext' WHERE Q_FIELD_ID = 903;

	UPDATE Q_TYPE_QUICKFIELD SET Q_OP_GROUP_NAME = 'fulltext' WHERE Q_FIELD_ID = 902;

	UPDATE Q_TYPE_QUICKFIELD SET Q_OP_GROUP_NAME = 'fulltext' WHERE Q_FIELD_ID = 903;
		 
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

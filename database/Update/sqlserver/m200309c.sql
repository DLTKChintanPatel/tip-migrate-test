/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/09/2020
   versions: 10.0.0.11
      issue: TQ-1630
       desc: Set default value for several columns of STG_GT_CAL_RECORD
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200309c'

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
	
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_GT_CAL_RECORD'
      AND column_name = 'CAL_COMPLETE' AND column_default is NULL)
	    ALTER TABLE STG_GT_CAL_RECORD ADD DEFAULT 'F' FOR CAL_COMPLETE;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_GT_CAL_RECORD'
      AND column_name = 'ATTACHMENT_GRP' AND column_default is NULL)
	    ALTER TABLE STG_GT_CAL_RECORD ADD DEFAULT 0 FOR ATTACHMENT_GRP;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_GT_CAL_RECORD'
      AND column_name = 'CAL_TYPE' AND column_default is NULL)
	    ALTER TABLE STG_GT_CAL_RECORD ADD DEFAULT 'C' FOR CAL_TYPE;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_GT_CAL_RECORD'
      AND column_name = 'PM_COMPLETE' AND column_default is NULL)
	    ALTER TABLE STG_GT_CAL_RECORD ADD DEFAULT 'F' FOR PM_COMPLETE;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

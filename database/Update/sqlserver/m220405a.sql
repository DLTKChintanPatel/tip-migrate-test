/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 04/05/2022
   versions: 10.0.0.17
      issue: TWJ-7690
       desc: Set default value for HOST_LAST_IMPORT_DATE of STG_GT_TST_STATION table
*/

DECLARE @filename varchar(10)
select @filename = 'm220405a'
DECLARE @res int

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
	
    
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_GT_TST_STATION'
    AND column_name = 'HOST_LAST_IMPORT_DATE' AND column_default is NULL)
	 ALTER TABLE STG_GT_TST_STATION ADD DEFAULT GETDATE() FOR HOST_LAST_IMPORT_DATE;
    UPDATE STG_GT_TST_STATION SET HOST_LAST_IMPORT_DATE = GETDATE() WHERE HOST_LAST_IMPORT_DATE IS NULL;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
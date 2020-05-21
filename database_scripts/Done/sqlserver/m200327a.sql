/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/27/2020
   versions: 10.0.0.11
      issue: 40301
       desc: SET STG WORK ORDER STATUS IS NOT NULLABLE AND ADD DEFAULT VALUE 
*/



DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200327a'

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
	

	set @ex = dbo.columnExists('STG_WORK_ORDER', 'WORK_ORDER_STATUS');
	if @ex > 0
	begin
		UPDATE STG_WORK_ORDER SET WORK_ORDER_STATUS = 'REL' WHERE WORK_ORDER_STATUS IS NULL;
		ALTER TABLE STG_WORK_ORDER ALTER COLUMN WORK_ORDER_STATUS NVARCHAR(3) NOT NULL;
	end;
	
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'STG_WORK_ORDER'
      AND column_name = 'WORK_ORDER_STATUS' AND column_default is NULL)
	    ALTER TABLE STG_WORK_ORDER ADD DEFAULT 'REL' FOR WORK_ORDER_STATUS;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
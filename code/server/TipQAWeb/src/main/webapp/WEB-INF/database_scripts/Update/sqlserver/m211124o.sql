/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/24/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Create index for AM_COMM_CRIT, AM_COMM_TO_CRIT_HIST, AM_CUSTOM_DATA, AM_OBJ_COMMENTS, AM_RESULT, AM_PROCESS_TO_CRIT_HIST table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211124o'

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
	
	SET @ex = dbo.indexExists('AM_COMM_CRIT', 'AM_COMM_CRIT0002');
	IF @ex < 1
	BEGIN
		CREATE INDEX AM_COMM_CRIT002 ON AM_COMM_CRIT (BUSINESS_UNIT, R_STATUS);
	END;
	
	SET @ex = dbo.indexExists('AM_COMM_TO_CRIT_HIST', 'AM_COMM_TO_CRIT_HIST001');
	IF @ex < 1
	BEGIN
		CREATE INDEX AM_COMM_TO_CRIT_HIST001 ON AM_COMM_TO_CRIT_HIST (BUSINESS_UNIT, COMM_REF_NUM, CRIT_CODE);
	END;
	
	SET @ex = dbo.indexExists('AM_CUSTOM_DATA', 'AM_CUSTOM_DATA001');
	IF @ex < 1
	BEGIN
		CREATE INDEX AM_CUSTOM_DATA001 ON AM_CUSTOM_DATA (BUSINESS_UNIT, AMSN, ELEMENT_ID, SCREEN_NAME, REVISION);
	END;
	
	SET @ex = dbo.indexExists('AM_OBJ_COMMENTS', 'AM_OBJ_COMMENTS002');
	IF @ex < 1
	BEGIN
		CREATE INDEX AM_OBJ_COMMENTS002 ON AM_OBJ_COMMENTS (BUSINESS_UNIT, R_STATUS);
	END;
	
	SET @ex = dbo.indexExists('AM_PROCESS_TO_CRIT_HIST', 'AM_PROCESS_TO_CRIT_HIST001');
	IF @ex < 1
	BEGIN
		CREATE INDEX AM_PROCESS_TO_CRIT_HIST001 ON AM_PROCESS_TO_CRIT_HIST (BUSINESS_UNIT, PROCESS_CODE, CRIT_CODE);
	END;
	
	SET @ex = dbo.indexExists('AM_RESULT', 'AM_RESULT002');
	IF @ex < 1
	BEGIN
		CREATE INDEX AM_RESULT002 ON AM_RESULT (BUSINESS_UNIT, AMSN, CRIT_SN, CRIT_CODE, CRIT_TYPE);
	END;
    
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
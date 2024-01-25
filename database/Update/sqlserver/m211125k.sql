/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/25/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add Index to table TM_WORK_SHIFT, TM_TRAINING_TYPE, TM_SURVEY_FREQ, TM_TRAINING_METHOD, TM_ROOM_SETUP, TM_PERSONNEL_TYPE, TM_PERSONNEL_CLASS
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211125k'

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

    	
  SET @ex = dbo.indexExists('TM_WORK_SHIFT', 'TM_WORK_SHIFT002');
  IF @ex < 1
  BEGIN
        CREATE INDEX TM_WORK_SHIFT002 ON TM_WORK_SHIFT (WORK_SHIFT, BUSINESS_UNIT ,WORK_SHIFT_DESC, R_STATUS);
  END;

      	    	
  SET @ex = dbo.indexExists('TM_TRAINING_TYPE', 'TM_TRAINING_TYPE002');
  IF @ex < 1
  BEGIN
        CREATE INDEX TM_TRAINING_TYPE002 ON TM_TRAINING_TYPE (TRAINING_TYPE, BUSINESS_UNIT, TRAINING_TYPE_DESC, R_STATUS);
  END;

  SET @ex = dbo.indexExists('TM_SURVEY_FREQ', 'TM_SURVEY_FREQ002');
  IF @ex < 1
  BEGIN
       CREATE INDEX TM_SURVEY_FREQ002 ON TM_SURVEY_FREQ (SURVEY_FREQ, BUSINESS_UNIT, SURVEY_FREQ_DESC, R_STATUS);
  END;

  SET @ex = dbo.indexExists('TM_TRAINING_METHOD', 'TM_TRAINING_METHOD002');
  IF @ex < 1
  BEGIN
       CREATE INDEX TM_TRAINING_METHOD002 ON TM_TRAINING_METHOD (TRAINING_METHOD, BUSINESS_UNIT, TRAINING_METHOD_DESC, R_STATUS);
  END;

  SET @ex = dbo.indexExists('TM_ROOM_SETUP', 'TM_ROOM_SETUP002');
  IF @ex < 1
  BEGIN
         CREATE INDEX TM_ROOM_SETUP002 ON TM_ROOM_SETUP (ROOM_SETUP, BUSINESS_UNIT, ROOM_SETUP_DESC, R_STATUS)
  END;

  SET @ex = dbo.indexExists('TM_PERSONNEL_TYPE', 'TM_PERSONNEL_TYPE002');
  IF @ex < 1
  BEGIN
         CREATE INDEX TM_PERSONNEL_TYPE002 ON TM_PERSONNEL_TYPE (PERSONNEL_TYPE, BUSINESS_UNIT, PERSONNEL_TYPE_DESC, R_STATUS)
  END;

  SET @ex = dbo.indexExists('TM_PERSONNEL_CLASS', 'TM_PERSONNEL_CLASS002');
  IF @ex < 1
  BEGIN
        CREATE INDEX TM_PERSONNEL_CLASS002 ON TM_PERSONNEL_CLASS (PERSONNEL_CLASS, BUSINESS_UNIT, PERSONNEL_CLASS_DESC, R_STATUS)
  END;
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
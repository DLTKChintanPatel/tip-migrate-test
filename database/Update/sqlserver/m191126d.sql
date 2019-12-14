/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/26/2019
   versions: 10.0.0.08
      issue: TQ-1532
       desc: Add Revised by and Date Revised columns for G_INSP_SKILL_CLASS, TM_SURVEY_FREQ, TM_TRAINING_METHOD, TM_ROOM_SETUP and TM_TRAINING_TYPE table
 New Fields: REVISED_BY, DATE_REVISED
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191126d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.08';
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
	ALTER TABLE G_INSP_SKILL_CLASS ADD REVISED_BY NVARCHAR(8) NULL;
	ALTER TABLE G_INSP_SKILL_CLASS ADD DATE_REVISED DATETIME NULL;

	ALTER TABLE TM_SURVEY_FREQ ADD REVISED_BY NVARCHAR(8) NULL;
	ALTER TABLE TM_SURVEY_FREQ ADD DATE_REVISED DATETIME NULL;

	ALTER TABLE TM_TRAINING_METHOD ADD REVISED_BY NVARCHAR(8) NULL;
	ALTER TABLE TM_TRAINING_METHOD ADD DATE_REVISED DATETIME NULL;

	ALTER TABLE TM_ROOM_SETUP ADD REVISED_BY NVARCHAR(8) NULL;
	ALTER TABLE TM_ROOM_SETUP ADD DATE_REVISED DATETIME NULL;

	ALTER TABLE TM_TRAINING_TYPE ADD REVISED_BY NVARCHAR(8) NULL;
	ALTER TABLE TM_TRAINING_TYPE ADD DATE_REVISED DATETIME NULL;
	
	execute update_end_step @p_update_filename = @filename;
end
go






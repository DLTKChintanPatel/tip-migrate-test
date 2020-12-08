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
DECLARE @ex int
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
	set @ex = dbo.columnExists('G_INSP_SKILL_CLASS', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE G_INSP_SKILL_CLASS ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	set @ex = dbo.columnExists('G_INSP_SKILL_CLASS', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE G_INSP_SKILL_CLASS ADD DATE_REVISED DATETIME NULL;	
	end;
	
	set @ex = dbo.columnExists('TM_SURVEY_FREQ', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE TM_SURVEY_FREQ ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	set @ex = dbo.columnExists('TM_SURVEY_FREQ', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE TM_SURVEY_FREQ ADD DATE_REVISED DATETIME NULL;	
	end;
	
	set @ex = dbo.columnExists('TM_TRAINING_METHOD', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE TM_TRAINING_METHOD ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	set @ex = dbo.columnExists('TM_TRAINING_METHOD', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE TM_TRAINING_METHOD ADD DATE_REVISED DATETIME NULL;	
	end;
	
	set @ex = dbo.columnExists('TM_ROOM_SETUP', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE TM_ROOM_SETUP ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	set @ex = dbo.columnExists('TM_ROOM_SETUP', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE TM_ROOM_SETUP ADD DATE_REVISED DATETIME NULL;	
	end;
	
	set @ex = dbo.columnExists('TM_TRAINING_TYPE', 'REVISED_BY');
	if @ex < 1
	begin
		ALTER TABLE TM_TRAINING_TYPE ADD REVISED_BY NVARCHAR(8) NULL;	
	end;
	set @ex = dbo.columnExists('TM_TRAINING_TYPE', 'DATE_REVISED');
	if @ex < 1
	begin
		ALTER TABLE TM_TRAINING_TYPE ADD DATE_REVISED DATETIME NULL;	
	end;
	
	
	execute update_end_step @p_update_filename = @filename;
end
go






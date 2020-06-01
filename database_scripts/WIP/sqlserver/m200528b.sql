/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 05/28/2020
   versions: 10.0.0.12
      issue: TQ-2426
       desc: Increse the size of SKILL LEVEL column in G_INSP_SKILL_LEVEL and G_INSP_SKILL_LEVEL_AUDIT table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @ex int
select @filename = 'm200528b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.12';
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


  	UPDATE G_INSP_SKILL_LEVEL SET SKILL_LEVEL = SUBSTRING(SKILL_LEVEL, 1, 10)

	set @ex = dbo.indexExists('G_INSP_SKILL_LEVEL', 'GINSPSKILLLEVEL001');
	if @ex > 0
	begin
	    DROP INDEX G_INSP_SKILL_LEVEL.GINSPSKILLLEVEL001;
	end;
	
	set @ex = dbo.columnExists('G_INSP_SKILL_LEVEL', 'SKILL_LEVEL');
	if @ex = 1
	begin
		ALTER TABLE G_INSP_SKILL_LEVEL ALTER COLUMN SKILL_LEVEL NVARCHAR(10) NOT NULL;
	end;

	set @ex = dbo.indexExists('G_INSP_SKILL_LEVEL', 'GINSPSKILLLEVEL001');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX GINSPSKILLLEVEL001 ON G_INSP_SKILL_LEVEL (SKILL_LEVEL, BUSINESS_UNIT, REVISION);
	end;



    UPDATE G_INSP_SKILL_LEVEL_AUDIT SET SKILL_LEVEL = SUBSTRING(SKILL_LEVEL, 1, 10)

	set @ex = dbo.indexExists('G_INSP_SKILL_LEVEL_AUDIT', 'GINSPSKILLLEVEL_AUDIT01');
	if @ex > 0
	begin
	    DROP INDEX G_INSP_SKILL_LEVEL_AUDIT.GINSPSKILLLEVEL_AUDIT01;
	end;

	set @ex = dbo.indexExists('G_INSP_SKILL_LEVEL_AUDIT', 'GINSPSKILLLEVEL_AUDIT02');
	if @ex > 0
	begin
	    DROP INDEX G_INSP_SKILL_LEVEL_AUDIT.GINSPSKILLLEVEL_AUDIT02;
	end;
	
	set @ex = dbo.columnExists('G_INSP_SKILL_LEVEL_AUDIT', 'SKILL_LEVEL');
	if @ex = 1
	begin
		ALTER TABLE G_INSP_SKILL_LEVEL_AUDIT ALTER COLUMN SKILL_LEVEL NVARCHAR(10) NOT NULL;
	end;

	set @ex = dbo.indexExists('G_INSP_SKILL_LEVEL_AUDIT', 'GINSPSKILLLEVEL_AUDIT01');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX GINSPSKILLLEVEL_AUDIT01 ON G_INSP_SKILL_LEVEL_AUDIT (SKILL_LEVEL, BUSINESS_UNIT, REVISION);
	end;

	set @ex = dbo.indexExists('G_INSP_SKILL_LEVEL_AUDIT', 'GINSPSKILLLEVEL_AUDIT02');
	if @ex < 1
	begin
		CREATE INDEX GINSPSKILLLEVEL_AUDIT02 ON G_INSP_SKILL_LEVEL_AUDIT (SKILL_LEVEL, BUSINESS_UNIT);
	end;
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 11/22/2022
   versions: 10.0.0.17
   issue: TWJ-8507
   desc: Add column ALLOW_SUPERVISOR_OVERRIDE field in G_INSP_SKILL_LEVEL and G_INSP_SKILL_LEVEL_AUDIT tables
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm221122a'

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

	set @ex = dbo.columnExists('G_INSP_SKILL_LEVEL', 'ALLOW_SUPERVISOR_OVERRIDE');
	if @ex < 1
	begin
		ALTER TABLE G_INSP_SKILL_LEVEL ADD ALLOW_SUPERVISOR_OVERRIDE NVARCHAR(1) NOT NULL  DEFAULT 'T' WITH VALUES;
	end;
	
	set @ex = dbo.columnExists('G_INSP_SKILL_LEVEL_AUDIT', 'ALLOW_SUPERVISOR_OVERRIDE');
	if @ex < 1
	begin
		ALTER TABLE G_INSP_SKILL_LEVEL_AUDIT ADD ALLOW_SUPERVISOR_OVERRIDE NVARCHAR(1) NOT NULL  DEFAULT 'T' WITH VALUES;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
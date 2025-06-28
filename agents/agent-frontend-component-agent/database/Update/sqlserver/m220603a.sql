/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 06/03/2022
   versions: 10.0.0.17
      issue: TWJ-8052
       desc: Create Index G_SKILL_LEVEL_OVERRIDE001 and G_SKILL_LEVEL_OVERRIDE002
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220603a'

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

    set @ex = dbo.indexExists('G_SKILL_LEVEL_OVERRIDE', 'G_SKILL_LEVEL_OVERRIDE001');
	if @ex < 1
	begin
	    CREATE INDEX G_SKILL_LEVEL_OVERRIDE001 ON G_SKILL_LEVEL_OVERRIDE (BUSINESS_UNIT, MOD_LINK_PK, MOD_LINK_FROM, OVERRIDDEN_FOR);
	end;

    set @ex = dbo.indexExists('G_SKILL_LEVEL_OVERRIDE', 'G_SKILL_LEVEL_OVERRIDE002');
	if @ex < 1
	begin
	    CREATE INDEX G_SKILL_LEVEL_OVERRIDE002 ON G_SKILL_LEVEL_OVERRIDE (DATE_APPROVED);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	execute update_end_step @p_update_filename = @filename;
end

go

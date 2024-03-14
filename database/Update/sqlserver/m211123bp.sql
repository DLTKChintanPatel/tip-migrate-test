/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/23/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add Index to G_SKILL_LEVEL_OVERRIDE 
*/

DECLARE @filename varchar(10)
select @filename = 'm211123bp'
DECLARE @res int
DECLARE @ex int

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
  --      Put all SQL statements here
  -- ----------------------------------------------------------------------
  
  SET @ex = dbo.indexExists('G_SKILL_LEVEL_OVERRIDE', 'G_SKILL_LEVEL_OVERRIDE001');
  IF @ex < 1
  BEGIN
	CREATE INDEX G_SKILL_LEVEL_OVERRIDE001 ON G_SKILL_LEVEL_OVERRIDE (BUSINESS_UNIT, MOD_LINK_PK, MOD_LINK_FROM, OVERRIDDEN_FOR);
  END;
  
  SET @ex = dbo.indexExists('G_SKILL_LEVEL_OVERRIDE', 'G_SKILL_LEVEL_OVERRIDE002');
  IF @ex < 1
  BEGIN
	CREATE INDEX G_SKILL_LEVEL_OVERRIDE002 ON G_SKILL_LEVEL_OVERRIDE (DATE_APPROVED);
  END;
  
  
  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
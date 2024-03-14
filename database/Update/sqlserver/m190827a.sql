/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 08/27/2019
    versions: WEB
      issue: 36849
       desc: Change the allowed description length for CA6M popup to 255 and add PARENT_PK to the G_DLL_CODES unique index
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190827a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.11';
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
    IF COL_LENGTH('G_DLL_CODES','CODE_DESC') IS NOT NULL
      alter table G_DLL_CODES alter column CODE_DESC nvarchar(255);
	

	
end
go
DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190827a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.11';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	

	Update G_DLL_CODETYPES set DESC_LENGTH = 255 where CODE_NAME = 'Causes';

	if exists (select * from sysindexes where name = 'GDLLCODES001') 
    DROP INDEX G_DLL_CODES.GDLLCODES001;
  
  if Not exists (select * from sysindexes where name = 'GDLLCODES001')
    CREATE UNIQUE INDEX GDLLCODES001 ON G_DLL_CODES (CODETYPE_SN, CODE_ID, BUSINESS_UNIT, PARENT_PK);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
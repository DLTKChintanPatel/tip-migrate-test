/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Dhaivat
       date: 11/19/2019
   versions: 10.0.0.08
      issue: 38765
       desc: Update TOOL_FAMILY column in all tables
*/
DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191119a'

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
  IF COL_LENGTH('GT_MASTER','TOOL_FAMILY') IS NULL
    ALTER TABLE GT_MASTER ALTER COLUMN TOOL_FAMILY NVARCHAR(80);
  
  IF COL_LENGTH('GT_MASTER_HIST','TOOL_FAMILY') IS NULL
    ALTER TABLE GT_MASTER_HIST ALTER COLUMN TOOL_FAMILY NVARCHAR(80);
  
  IF COL_LENGTH('GT_RR_HEADER','TOOL_FAMILY') IS NULL
    ALTER TABLE GT_RR_HEADER ALTER COLUMN TOOL_FAMILY NVARCHAR(80);
  
  if exists (select * from sysindexes where name = 'GT_TOOL_FAMILY.GT_TOOL_FAMILY001')
    DROP INDEX GT_TOOL_FAMILY.GT_TOOL_FAMILY001;
  
  IF COL_LENGTH('GT_TOOL_FAMILY','TOOL_FAMILY') IS NULL
    ALTER TABLE GT_TOOL_FAMILY ALTER COLUMN TOOL_FAMILY NVARCHAR(80) NOT NULL;
  
  IF COL_LENGTH('GT_TOOL_FAMILY','TOOL_FAMILY_DESC') IS NULL
    ALTER TABLE GT_TOOL_FAMILY ALTER COLUMN TOOL_FAMILY_DESC NVARCHAR(120);
  
  if Not exists (select * from sysindexes where name = 'GT_TOOL_FAMILY001')
    CREATE UNIQUE INDEX GT_TOOL_FAMILY001 ON GT_TOOL_FAMILY (TOOL_FAMILY,REVISION,BUSINESS_UNIT);

  IF COL_LENGTH('GT_TYPE','TOOL_FAMILY') IS NULL
    ALTER TABLE GT_TYPE ALTER COLUMN TOOL_FAMILY NVARCHAR(80);
  
  IF COL_LENGTH('GT_TYPE_HIST','TOOL_FAMILY') IS NULL
    ALTER TABLE GT_TYPE_HIST ALTER COLUMN TOOL_FAMILY NVARCHAR(80);

	execute update_end_step @p_update_filename = @filename;
end
go



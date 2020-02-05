/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 12/05/2019
   versions: 10.0.0.08
      issue: 38587
       desc: create extension table for g_auto_level to hold revised date/who information
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191205b'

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
	
  if Not exists (select * from sysobjects where name = 'G_AUTO_LEVEL_EXT')
    CREATE TABLE G_AUTO_LEVEL_EXT (
	  G_AUTO_LEVEL_PK  NUMERIC(10) NOT NULL,
	  REVISED_BY NVARCHAR(8)  NOT NULL,
	  DATE_REVISED  DATETIME  NOT NULL
	);

  if Not exists (select * from sysindexes where name = 'G_AUTO_LEVEL_EXT001')
    CREATE UNIQUE INDEX G_AUTO_LEVEL_EXT001 ON G_AUTO_LEVEL_EXT (G_AUTO_LEVEL_PK);
	
	execute update_end_step @p_update_filename = @filename;
end
go




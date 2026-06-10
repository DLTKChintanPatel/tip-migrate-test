/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
   mods by: Asik Gazi
   date: 01/14/2026
   versions: 10.20
   issue: Data truncation when unchecking default query checkbox
   desc: Increase CONDITIONS column size to NVARCHAR(MAX) to prevent truncation errors
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm260114a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.20';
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

	-- Check current data type of CONDITIONS column
	set @cnt = (SELECT 1
				FROM INFORMATION_SCHEMA.COLUMNS
				WHERE TABLE_NAME = 'Q_SAVED_QUERY'
				AND COLUMN_NAME = 'CONDITIONS'
				AND DATA_TYPE = 'nvarchar'
				AND CHARACTER_MAXIMUM_LENGTH <> -1);

	if @cnt = 1
	begin
		PRINT 'Altering Q_SAVED_QUERY.CONDITIONS column to NVARCHAR(MAX)';
		ALTER TABLE Q_SAVED_QUERY ALTER COLUMN CONDITIONS NVARCHAR(MAX) NULL;
	end
	else
	begin
		PRINT 'Q_SAVED_QUERY.CONDITIONS column is already NVARCHAR(MAX) or correct size';
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
   mods by: TIP Technologies
   date: 02/13/2026
   versions: 10.20
   issue: WR-2329766-JMW-0001
   desc: Add Default Segment Label field to Data Segments
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm260213a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = 'TBD';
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

	-- Check if DEFAULT_SEGMENT_LABEL column exists in G_UI_ELEMENTS
	set @cnt = (SELECT COUNT(*)
				FROM INFORMATION_SCHEMA.COLUMNS
				WHERE TABLE_NAME = 'G_UI_ELEMENTS'
				AND COLUMN_NAME = 'DEFAULT_SEGMENT_LABEL');

	if @cnt = 0
	begin
		PRINT 'Adding DEFAULT_SEGMENT_LABEL column to G_UI_ELEMENTS';
		ALTER TABLE G_UI_ELEMENTS ADD DEFAULT_SEGMENT_LABEL NVARCHAR(40) NULL;
	end
	else
	begin
		PRINT 'DEFAULT_SEGMENT_LABEL column already exists in G_UI_ELEMENTS';
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

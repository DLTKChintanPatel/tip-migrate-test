/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
   mods by: Krishna
   date: 02/22/2026
   versions: 10.20
   issue: WR-2329766-JMW-0006
   desc: Add SEGMENT_LABEL column to G_UI_RECORDS_TO_ELEMENTS for per-instance segment label override
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm260222a'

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

	-- Add SEGMENT_LABEL column to G_UI_RECORDS_TO_ELEMENTS
  IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.G_UI_RECORDS_TO_ELEMENTS') AND name = 'SEGMENT_LABEL')
	begin
    ALTER TABLE G_UI_RECORDS_TO_ELEMENTS ADD SEGMENT_LABEL NVARCHAR(40) NULL;
	  PRINT 'Column SEGMENT_LABEL added to G_UI_RECORDS_TO_ELEMENTS'
	end
	else
	begin
	  PRINT 'Column SEGMENT_LABEL already exists in G_UI_RECORDS_TO_ELEMENTS'
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

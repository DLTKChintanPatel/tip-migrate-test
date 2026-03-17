/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
   mods by: Sandesh Jadhav
   date: 02/18/2026
   versions: 10.20
   issue: WR-2329766-JMW-0002
   desc: Populate Default Segment Label with Segment Name for all existing Data Segments
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm260218c'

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

	-- Populate DEFAULT_SEGMENT_LABEL with LABEL value for all Data Segments
	UPDATE G_UI_ELEMENTS SET DEFAULT_SEGMENT_LABEL = LABEL WHERE DEFAULT_SEGMENT_LABEL IS NULL;

	PRINT 'Updated DEFAULT_SEGMENT_LABEL with LABEL for all Data Segments';

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Claude Code
   date: 12/01/2025
   versions: 10.19
   issue: 2288695
   desc: Update existing FME Task Plan Template to include task assignment details
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm251201a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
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

	-- Update the FME Task Assignment Email Template to include task details
	UPDATE G_NOTIFICATION_TEMPLATE
	SET CONTENT = '<p><b>Failure Mode &amp; Effects FME Document &lt;FME Number&gt; at Status &lt;FME Status&gt; in Business Unit &lt;Business Unit&gt; was assigned to &lt;Task Assigned To&gt; (&lt;Task Assigned To Details&gt;) on &lt;Date Modified&gt; by &lt;Who Modified&gt; (&lt;Who Modified Details&gt;)</b></p><p><br></p><p><b>Task(s) Assigned:</b><br>&lt;Task Action&gt;</p><p><br></p><p>&lt;Record Link&gt;</p>',
		DATE_REVISED = GETUTCDATE(),
		REVISED_BY = 'SYSTEM'
	WHERE DESCRIPTION = 'Default FME Task Plan Template'
	AND MODULE_TYPE = 'FME';

	PRINT 'FME Task Plan Template updated with task assignment details';

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

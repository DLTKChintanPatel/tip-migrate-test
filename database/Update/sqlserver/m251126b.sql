/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Claude Code
   date: 11/26/2025
   versions: 10.19
   issue: 2288695
   desc: Update 'Default CM Task Plan Template' to display task codes for bulk email notifications.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm251126b'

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

	-- Update CM Task Plan Template to include Task Code display
	-- NOTE: Placeholders use HTML entities (&lt; and &gt;) not angle brackets
	-- NOTE: The "Note" text is added dynamically by code, not in template
	UPDATE G_NOTIFICATION_TEMPLATE
	SET CONTENT = '<p>Change Management CM Document &lt;CM Number&gt; at Status &lt;CM Status&gt; in Business Unit &lt;Business Unit&gt; was assigned to &lt;CM Who Resp&gt; (&lt;CM Who Resp Details&gt;) on &lt;Date Modified&gt; by &lt;Who Modified&gt; (&lt;Who Modified Details&gt;) on &lt;Date Modified&gt;.</p>

<p><strong>Assigned Task Codes: &lt;Task Code&gt;</strong></p>

<p>Summary: &lt;CM Summary&gt;</p>

<p>&lt;Record Link&gt;</p>'
	WHERE DESCRIPTION = 'Default CM Task Plan Template'
	AND MODULE_TYPE = 'CM';

	PRINT 'Updated Default CM Task Plan Template content'

	-- ----------------------------------------------------------------------
	--			Log the mod - do not modify this procedure call
	-- ----------------------------------------------------------------------
	execute update_end_step @p_update_filename = @filename;
End

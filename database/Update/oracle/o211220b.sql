/*
	Quality Database Modification SQL Script
	Copyright (C) TIP Technologies, Inc. 1989-2021
	mods by: Enosis
	date: 12/20/2021
	versions: 10.0.0.16
	issue: TWJ-2291
	desc: Updating CM Default Notification Template content.
*/

set define off;

DECLARE
	filename varchar(10);
	res NUMBER;
BEGIN
	filename := 'o211220b';
	res := update_begin_step(filename, '10.0.0.16');
	if res = 1 then
	Begin
		dbms_output.put_line(concat('skipped ', filename));
		RETURN;
	End;
	Else
	Begin
		dbms_output.put_line(concat('execute ', filename));
		-- ----------------------------------------------------------------------
		--			Put all SQL statements here
		-- ----------------------------------------------------------------------
		UPDATE G_NOTIFICATION_TEMPLATE
		SET CONTENT = '<p>Change Management CM Document &lt;CM Number&gt; at Status &lt;CM Status&gt; in Business Unit &lt;Business Unit&gt;  &lt;Task Code&gt; was assigned to &lt;CM Who Resp&gt; (&lt;CM Who Resp Details&gt;) on &lt;Date Modified&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt;</p><p><br></p><p>Task Description: &lt;Task Description&gt;</p><p>Task Date Due: &lt;Task Due Date&gt;</p><p><br></p><p>&lt;Record Link&gt;</p><p><br></p>'
		WHERE
			MODULE_TYPE = 'CM'
			AND DESCRIPTION = 'Default CM Notification Template'
			AND DBMS_LOB.COMPARE(CONTENT, TO_CLOB('<p>Change Management CM Document &lt;CM Number&gt; at Status &lt;CM Status&gt; in Business Unit &lt;Business Unit&gt;  &lt;Task Code&gt; was assigned to &lt;CM Who Resp&gt; (&lt;CM Who Resp Details&gt;) on &lt;Date Modified&gt; by &lt;<span style="font-size: 12px;">Who Modified&gt;</span> ( &lt;<span style="font-size: 12px;">Who Modified Details</span>&gt; ) on &lt;Date Modified&gt;</p><p><br></p><p>Task Description: &lt;Task Description&gt;</p><p>Task Date Due: &lt;Task Due Date&gt;</p><p><br></p><p>&lt;Record Link&gt;</p><p><br></p>')) = 0;

		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
		update_end_step(filename);
		commit;
	end;
	End If;	 
END;
/
Exit;
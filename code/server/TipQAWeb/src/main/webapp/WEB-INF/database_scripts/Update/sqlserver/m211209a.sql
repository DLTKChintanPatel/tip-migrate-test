/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/09/2021
   versions: 10.0.0.16
      issue: TWJ-6232
       desc: Updating RSK Default Task Plan Template for notifications.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm211209a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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

    UPDATE G_NOTIFICATION_TEMPLATE SET CONTENT = '<p>Risk Management RSK Document &lt;RSK Number&gt; at Status &lt;RSK Status&gt; in Business Unit &lt;Business Unit&gt; &lt;Task Item&gt; was assigned to &lt;Task Assigned To&gt; (&lt;Task Assigned To Details&gt;) on &lt;Date Modified&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt;</p><p><br></p><p>Task Date Due: &lt;Task Due Date&gt;</p><p><br></p><p>&lt;Record Link&gt;</p><p><br></p>' WHERE MODULE_TYPE = 'RSK' AND DESCRIPTION = 'Default Task Plan Template';

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
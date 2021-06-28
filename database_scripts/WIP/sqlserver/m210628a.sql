/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 06/28/2021
   versions: 10.0.0.16
   issue: TWJ-2687
   desc: Update notification template content for dashboard escaping html tag sybmol
*/

DECLARE @filename varchar(10)
    DECLARE @res int
    DECLARE @ex int
    select @filename = 'm210628a'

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

    UPDATE G_NOTIFICATION_TEMPLATE
    SET CONTENT = REPLACE(REPLACE(REPLACE(CONTENT, '<Trend Name>', '&lt;Trend Name&gt;'), '<Limit>', '&lt;Limit&gt;'), '<Value>', '&lt;Value&gt;'),
    MODULE_TYPE = 'DASHBO'
    WHERE MODULE_TYPE IN ('DASHBO', 'DashBo') 
    AND [DESCRIPTION] IN ('Default High Alert Notification', 'Default Low Alert Notification')

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go
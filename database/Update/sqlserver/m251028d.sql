/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Nikita Patel
   date: 10/28/2025
   versions: 10.20
   issue: TFS-2434522 / TFS-2506384
   desc: Update notification template placeholders from <MRP Revision> to <Routing Revision>
*/

DECLARE @filename varchar(10)
    DECLARE @res int
    DECLARE @ex int
    DECLARE @rowCount int
    select @filename = 'm251028d'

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
    --		Put all SQL statements here
    -- ----------------------------------------------------------------------

    -- Update SUBJECT column: <MRP Revision> to <Routing Revision>
    UPDATE G_NOTIFICATION_TEMPLATE
    SET SUBJECT = REPLACE(SUBJECT, '<MRP Revision>', '<Routing Revision>')
    WHERE SUBJECT LIKE '%<MRP Revision>%';

    SELECT @rowCount = @@ROWCOUNT;
    PRINT 'Updated ' + CAST(@rowCount AS VARCHAR(10)) + ' records in SUBJECT column';

    -- Update BODY_TEXT column: <MRP Revision> to <Routing Revision>
    UPDATE G_NOTIFICATION_TEMPLATE
    SET BODY_TEXT = REPLACE(BODY_TEXT, '<MRP Revision>', '<Routing Revision>')
    WHERE BODY_TEXT LIKE '%<MRP Revision>%';

    SELECT @rowCount = @@ROWCOUNT;
    PRINT 'Updated ' + CAST(@rowCount AS VARCHAR(10)) + ' records in BODY_TEXT column';

    -- Update BODY_HTML column: &lt;MRP Revision&gt; to &lt;Routing Revision&gt;
    UPDATE G_NOTIFICATION_TEMPLATE
    SET BODY_HTML = REPLACE(BODY_HTML, '&lt;MRP Revision&gt;', '&lt;Routing Revision&gt;')
    WHERE BODY_HTML LIKE '%&lt;MRP Revision&gt;%';

    SELECT @rowCount = @@ROWCOUNT;
    PRINT 'Updated ' + CAST(@rowCount AS VARCHAR(10)) + ' records in BODY_HTML column';

    PRINT 'Successfully updated notification template placeholders from <MRP Revision> to <Routing Revision>';

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    execute update_end_step @p_update_filename = @filename;
end
go

/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Nikita Patel
   date: 10/28/2025
   versions: 10.20
   issue: TFS-2434522 / TFS-2506384
   desc: Update notification template placeholders from <MRP Revision> to <Routing Revision>
*/

DECLARE
    v_filename VARCHAR2(10) := 'o251028d';
    v_res NUMBER;
    v_row_count NUMBER;
BEGIN
    -- Check if update should be skipped
    v_res := update_begin_step(p_update_filename => v_filename, p_version => '10.20');

    IF v_res = 1 THEN
        dbms_output.put_line('skipped ' || v_filename);
        RETURN;
    ELSE
        dbms_output.put_line('execute ' || v_filename);

        -- ----------------------------------------------------------------------
        --		Put all SQL statements here
        -- ----------------------------------------------------------------------

        -- Update SUBJECT column: <MRP Revision> to <Routing Revision>
        UPDATE G_NOTIFICATION_TEMPLATE
        SET SUBJECT = REPLACE(SUBJECT, '<MRP Revision>', '<Routing Revision>')
        WHERE SUBJECT LIKE '%<MRP Revision>%';

        v_row_count := SQL%ROWCOUNT;
        dbms_output.put_line('Updated ' || v_row_count || ' records in SUBJECT column');

        -- Update BODY_TEXT column: <MRP Revision> to <Routing Revision>
        UPDATE G_NOTIFICATION_TEMPLATE
        SET BODY_TEXT = REPLACE(BODY_TEXT, '<MRP Revision>', '<Routing Revision>')
        WHERE BODY_TEXT LIKE '%<MRP Revision>%';

        v_row_count := SQL%ROWCOUNT;
        dbms_output.put_line('Updated ' || v_row_count || ' records in BODY_TEXT column');

        -- Update BODY_HTML column: &lt;MRP Revision&gt; to &lt;Routing Revision&gt;
        UPDATE G_NOTIFICATION_TEMPLATE
        SET BODY_HTML = REPLACE(BODY_HTML, '&lt;MRP Revision&gt;', '&lt;Routing Revision&gt;')
        WHERE BODY_HTML LIKE '%&lt;MRP Revision&gt;%';

        v_row_count := SQL%ROWCOUNT;
        dbms_output.put_line('Updated ' || v_row_count || ' records in BODY_HTML column');

        dbms_output.put_line('Successfully updated notification template placeholders from <MRP Revision> to <Routing Revision>');

        -- Commit changes
        COMMIT;

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        update_end_step(p_update_filename => v_filename);
    END IF;

EXCEPTION
    WHEN OTHERS THEN
        dbms_output.put_line('Error in ' || v_filename || ': ' || SQLERRM);
        ROLLBACK;
        RAISE;
END;
/

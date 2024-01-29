/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: tab
   date: 04/08/2021
   versions: 10.0.0.16
   issue: TWJ-3776
   desc: Add PAGE fields to the *_ATTACH_CRIT tables
*/

DECLARE
    filename varchar(10);
    res NUMBER;
    column_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
    filename := 'o210408d';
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

            BEGIN
                execute immediate
                'ALTER TABLE AC_CRIT_ATTACH ADD PAGE NUMBER(10, 0)';
            EXCEPTION
                WHEN column_exists THEN
                NULL;
            END;

            BEGIN
                execute immediate
                'ALTER TABLE AM_CRIT_ATTACH ADD PAGE NUMBER(10, 0)';
            EXCEPTION
                WHEN column_exists THEN
                NULL;
            END;

            BEGIN
                execute immediate
                'ALTER TABLE APQ_CRIT_ATTACH ADD PAGE NUMBER(10, 0)';
            EXCEPTION
                WHEN column_exists THEN
                NULL;
            END;

            BEGIN
                execute immediate
                'ALTER TABLE CA_CRIT_ATTACH ADD PAGE NUMBER(10, 0)';
            EXCEPTION
                WHEN column_exists THEN
                NULL;
            END;

            BEGIN
                execute immediate
                'ALTER TABLE CH_CRIT_ATTACH ADD PAGE NUMBER(10, 0)';
            EXCEPTION
                WHEN column_exists THEN
                NULL;
            END;

            BEGIN
                execute immediate
                'ALTER TABLE DM_CRIT_ATTACH ADD PAGE NUMBER(10, 0)';
            EXCEPTION
                WHEN column_exists THEN
                NULL;
            END;

            BEGIN
                execute immediate
                'ALTER TABLE G_CRIT_ATTACH ADD PAGE NUMBER(10, 0)';
            EXCEPTION
                WHEN column_exists THEN
                NULL;
            END;

            BEGIN
                execute immediate
                'ALTER TABLE GT_CRIT_ATTACH ADD PAGE NUMBER(10, 0)';
            EXCEPTION
                WHEN column_exists THEN
                NULL;
            END;

            BEGIN
                execute immediate
                'ALTER TABLE IP_CRIT_ATTACH ADD PAGE NUMBER(10, 0)';
            EXCEPTION
                WHEN column_exists THEN
                NULL;
            END;

            BEGIN
                execute immediate
                'ALTER TABLE NC_CRIT_ATTACH ADD PAGE NUMBER(10, 0)';
            EXCEPTION
                WHEN column_exists THEN
                NULL;
            END;

            BEGIN
                execute immediate
                'ALTER TABLE RI_CRIT_ATTACH ADD PAGE NUMBER(10, 0)';
            EXCEPTION
                WHEN column_exists THEN
                NULL;
            END;

            BEGIN
                execute immediate
                'ALTER TABLE SN_CRIT_ATTACH ADD PAGE NUMBER(10, 0)';
            EXCEPTION
                WHEN column_exists THEN
                NULL;
            END;

            BEGIN
                execute immediate
                'ALTER TABLE SPC_CRIT_ATTACH ADD PAGE NUMBER(10, 0)';
            EXCEPTION
                WHEN column_exists THEN
                NULL;
            END;

            BEGIN
                execute immediate
                'ALTER TABLE SR_CRIT_ATTACH ADD PAGE NUMBER(10, 0)';
            EXCEPTION
                WHEN column_exists THEN
                NULL;
            END;

            BEGIN
                execute immediate
                'ALTER TABLE TCM_CRIT_ATTACH ADD PAGE NUMBER(10, 0)';
            EXCEPTION
                WHEN column_exists THEN
                NULL;
            END;

            BEGIN
                execute immediate
                'ALTER TABLE TM_CRIT_ATTACH ADD PAGE NUMBER(10, 0)';
            EXCEPTION
                WHEN column_exists THEN
                NULL;
            END;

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

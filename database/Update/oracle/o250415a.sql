/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 04/15/2025
   versions: 10.19
      issue: 2361185
       desc: Convert Mixed case 'Nc' sub-string to 'NC' from popup names from FORM_DESC column in G_DLL_FORMS table
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
BEGIN
	filename := 'o250415a';
	res := update_begin_step(filename, '10.19');
	IF res = 1 THEN
        BEGIN
            dbms_output.put_line(concat('skipped ', filename));
            RETURN;
        END;
	ELSE
        BEGIN
            dbms_output.put_line(concat('execute ', filename));
            -- ----------------------------------------------------------------------
            --			Put all SQL statements here
            -- ----------------------------------------------------------------------

            EXECUTE IMMEDIATE 'UPDATE G_DLL_FORMS 
                                SET FORM_DESC =
                                CASE
                                    WHEN LOWER(SUBSTR(FORM_DESC, 1, 2)) = ''nc''
                                    THEN ''NC'' || SUBSTR(FORM_DESC, 3)
                                    ELSE FORM_DESC
                                END 
                            WHERE FORM_DESC LIKE ''Nc%''';

            -- ----------------------------------------------------------------------
            -- This EXECUTE MUST be here to prevent this batch from running again
            -- ----------------------------------------------------------------------
            update_end_step(filename);
            COMMIT;
        END;
	END IF;
END;
/
EXIT;

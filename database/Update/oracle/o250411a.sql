/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 04/11/2025
   versions: 10.19
      issue: 2361185
       desc: Convert Mixed case 'Nc' sub-string to 'NC' for the Popup names that appear in the MD > Popup Code
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
BEGIN
	filename := 'o250411a';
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

            EXECUTE IMMEDIATE 'UPDATE G_DLL_FORMS SET FORM_DESC = ''NC Closure Popup(4)''
                            WHERE FORM_DESC = ''Nc Closure Popup(4)''';

            EXECUTE IMMEDIATE 'UPDATE G_DLL_FORMS SET FORM_DESC = ''NC Disposition Popup(7)''
                            WHERE FORM_DESC = ''Nc Disposition Popup(7)''';

            EXECUTE IMMEDIATE 'UPDATE G_DLL_FORMS SET FORM_DESC = ''NC Generic Popup(1)''
                            WHERE FORM_DESC = ''Nc Generic Popup(1)''';

            EXECUTE IMMEDIATE 'UPDATE G_DLL_FORMS SET FORM_DESC = ''NC Predisposition Popup(7)''
                            WHERE FORM_DESC = ''Nc Predisposition Popup(7)''';

            EXECUTE IMMEDIATE 'UPDATE G_DLL_FORMS SET FORM_DESC = ''NC Predisposition Popup(9)''
                            WHERE FORM_DESC = ''Nc Predisposition Popup(9)''';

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

/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis Solutions
       date: 09/12/2022
   versions: 10.0.0.17
      issue: TWJ-7728
       desc: Change Grouping key for RI Project Description in Q_TYPE_FIELDS
*/

DECLARE 
	filename varchar(10);
	res NUMBER;
	projectDescID NUMBER;
	no_data_found EXCEPTION;
	PRAGMA EXCEPTION_INIT(no_data_found, 100);
	
BEGIN
	filename := 'o220912a';
	res := update_BEGIN_step(filename, '10.0.0.17');
	
	IF res = 1 THEN
	BEGIN
		dbms_output.put_line(CONCAT('skipped ', filename));
		RETURN;
	END;
	
	ELSE
	BEGIN
		dbms_output.put_line(CONCAT('execute ', filename));
		-- ----------------------------------------------------------------------
		--			Put all SQL statements here
		-- ----------------------------------------------------------------------
		
		BEGIN
			SELECT ID INTO projectDescID FROM Q_FIELD 
				WHERE DISPLAY_KEY = 'PROJECT_DESCRIPTION' AND GROUPING_KEY = 'SI_INFO_GROUP' AND ID < 100000;
		
			IF projectDescID > 0 THEN
				BEGIN
					UPDATE Q_TYPE_FIELDS SET GROUPING_KEY = 'RI_INFO_GROUP'
					WHERE Q_FIELD_ID = projectDescID;
				END;
			END IF;
		EXCEPTION
			WHEN no_data_found THEN
				NULL;
		END;

		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
		update_END_step(filename);
		COMMIT;

	END;
	
	END IF;
END;
/
EXIT;

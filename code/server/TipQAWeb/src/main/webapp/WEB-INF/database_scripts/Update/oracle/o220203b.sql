/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 02/03/2022
   versions: 10.0.0.17
      issue: TWJ-6975
       desc: Update CA_LETTER from DEFAULT to LTACTION
*/

DECLARE 
  res NUMBER;
  filename varchar(10);
  BusinessUnit varchar2(3 char);
  CURSOR business_unit_cursor is 
    SELECT DISTINCT BUSINESS_UNIT FROM G_BUSINESS_UNIT;

BEGIN
filename := 'o220203b';
  res := update_begin_step(filename, '10.0.0.17');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
		OPEN business_unit_cursor; 
		LOOP 
			FETCH business_unit_cursor into BusinessUnit;
			EXIT WHEN business_unit_cursor%notfound;
		
			DECLARE ltaction_exists number := 0;
			BEGIN
				SELECT COUNT(*) INTO ltaction_exists FROM CA_LETTER WHERE BUSINESS_UNIT = BusinessUnit AND CONFIG_NAME = 'LTACTION';
			   
				IF (ltaction_exists > 0) THEN		
					--Both 'DEFAULT' and 'LTACTION' is present, therefore delete DEFAULT
					DELETE FROM CA_LETTER WHERE BUSINESS_UNIT = BusinessUnit AND CONFIG_NAME = 'DEFAULT';
				ELSE 
					UPDATE CA_LETTER SET CONFIG_NAME = 'LTACTION' WHERE BUSINESS_UNIT = BusinessUnit AND CONFIG_NAME = 'DEFAULT';
				END IF;
			END;
		END LOOP; 
		CLOSE business_unit_cursor;
	  
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	  END;
	END IF;
END;
/
EXIT;

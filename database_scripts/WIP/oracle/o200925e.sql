/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/25/2020
   versions: 10.0.0.15
      issue: TWJ-1582
       desc: Set default MATL_ALLOC_PROJECT_VALIDATE value in TCM_SETUP table
*/

DECLARE 
  filename VARCHAR2(10);
  res NUMBER;
  BusinessUnit VARCHAR2(3 char);
  MaxRevision NUMBER := 0;
  CURSOR business_unit_cursor is 
    SELECT DISTINCT BUSINESS_UNIT FROM G_BUSINESS_UNIT;
BEGIN
  filename := 'o200925e';
  res := update_begin_step(filename, '10.0.0.15');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
      dbms_output.put_line(concat('execute ', filename));
      -- ----------------------------------------------------------------------
      --            Put all SQL statements here
      -- ----------------------------------------------------------------------

		BEGIN
			OPEN business_unit_cursor; 
				LOOP 
				FETCH business_unit_cursor into BusinessUnit; 
				  EXIT WHEN business_unit_cursor%notfound;   
					BEGIN
					    SELECT MAX(REVISION) INTO MaxRevision FROM TCM_SETUP WHERE BUSINESS_UNIT = BusinessUnit;      	
					    UPDATE TCM_SETUP SET MATL_ALLOC_PROJECT_VALIDATE = 'T' WHERE BUSINESS_UNIT = BusinessUnit AND REVISION = MaxRevision;
					    EXCEPTION 
						WHEN NO_DATA_FOUND THEN
							MaxRevision := 0;
					END;
				END LOOP;
			CLOSE business_unit_cursor;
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

/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 05/24/2021
   versions: 10.0.0.16
      issue: TWJ-5174
       desc: Insert missing SN_LOWER_LEVEL_EXT records for SN_LOWER_LEVEL records.
*/

DECLARE 
  filename VARCHAR(10);
  res NUMBER;
  snLowerPk NUMBER;
  
  CURSOR db_cursor IS 
    SELECT SLL.SN_LOWER_LEVEL_PK FROM SN_LOWER_LEVEL SLL 
	LEFT JOIN SN_LOWER_LEVEL_EXT SLLE 
	ON SLL.SN_LOWER_LEVEL_PK = SLLE.SN_LOWER_LEVEL_PK 
	WHERE SLLE.SN_LOWER_LEVEL_PK IS NULL;
  
BEGIN
  filename := 'o210524a';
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
		OPEN db_cursor; 
		LOOP 
			FETCH db_cursor into snLowerPk; 
				EXIT WHEN db_cursor%notfound;
			BEGIN
				INSERT INTO SN_LOWER_LEVEL_EXT (SN_LOWER_LEVEL_PK, TRACE_BY_INVENTORY_ITEM_NUMBER) VALUES (snLowerPk, 'F');
			END;
	    END LOOP; 
	    CLOSE db_cursor; 

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      COMMIT;
	  
    END;
  End If;	 
END;
/
Exit;
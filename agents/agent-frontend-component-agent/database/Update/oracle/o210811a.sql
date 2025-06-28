/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 08/11/2021
   versions: 10.0.0.16
      issue: TWJ-2370
       desc: Add Middle Initial in Query Builder for TM > Personnel Master 
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
BEGIN
  filename := 'o210811a';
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
            INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
            VALUES (1250, 'MIDDLE_INITIAL', 'TM_PERSONNEL_GROUP', 'text', 'TM_PERSONNEL.FIRST_INITIAL', 'T');
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                NULL;
        END;
      
        BEGIN
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER)
            VALUES ('TM_PM', 1250, 18);
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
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
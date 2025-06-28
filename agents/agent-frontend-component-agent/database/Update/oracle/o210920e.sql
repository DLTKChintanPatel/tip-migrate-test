/*
	Quality Database Modification SQL Script
	Copyright (C) TIP Technologies, Inc. 1989-2021
	mods by: mwi
	date: 09/20/2021
	versions: 10.0.0.16
	issue: TWJ-5533
	desc: Add and Update fields for GT Process and GT Master Query Builder
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
BEGIN
  filename := 'o210920e';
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
            INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES (1258, 'DATE_CURRENT_CALIBRATION_DUE', 'GT_PROCESS_GROUP', 'date', 'GT_CAL_RECORD.CAL_DUE_DATE', 'F');
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                NULL;
        END;
      
        BEGIN
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES ('GT_PR', 1258, 41, 'GT_PROCESS_GROUP', 'date');
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                NULL;
        END;
		
		BEGIN
            INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES (1259, 'DATE_NEXT_PM_DUE', 'GT_PROCESS_GROUP', 'date', 'GT_PREVENT_MAINTENANCE.NEXT_PM_DATE', 'F');
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                NULL;
        END;
      
        BEGIN
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES ('GT_PR', 1259, 42, 'GT_PROCESS_GROUP', 'date');
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                NULL;
        END;
		
		BEGIN
            INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES (1260, 'DATE_LAST_MAINTAINED', 'GT_MASTER_GROUP', 'date', 'GT_PREVENT_MAINTENANCE.LAST_PM_DATE', 'F');
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                NULL;
        END;
      
        BEGIN
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME)
            VALUES ('GT_MS', 1260, 81, 'GT_MASTER_GROUP', 'date');
        EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                NULL;
        END;
		
		update Q_FIELD set DISPLAY_KEY = 'DATE_LAST_CALIBRATION' where ID = 571;
	
	    update Q_FIELD set DISPLAY_KEY = 'DATE_NEXT_PM_DUE', DB_FIELD = 'GT_PREVENT_MAINTENANCE.NEXT_PM_DATE' where ID = 883;
	  	  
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
/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 06/02/2021
   versions: 10.0.0.16
      issue: TWJ-2513
       desc: Adding Percent Complete and Risk Assessment Level in APQ Fast Find dropdown and renaming fields in Dashboard's APQ Dataset.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o210602a';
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
            INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME) VALUES('APQ', 1031, 16, 'text');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;

        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME) VALUES('APQ', 1039, 18, 'apqRiskLevel');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;

        UPDATE Q_FIELD SET DISPLAY_KEY = 'TASK_PERCENT_COMPLETE' WHERE ID = 1031;

        UPDATE Q_FIELD SET DISPLAY_KEY = 'TASK_DATE_ACTION_DUE' WHERE ID = 1033;

        UPDATE Q_FIELD SET DISPLAY_KEY = 'TASK_DATE_COMPLETED' WHERE ID = 1034;

        UPDATE Q_FIELD SET DISPLAY_KEY = 'TASK_DATE_EXTENDED' WHERE ID = 1035;

        UPDATE Q_FIELD SET DISPLAY_KEY = 'TASK_RISK_ASSESSMENT_LEVEL' WHERE ID = 1039;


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
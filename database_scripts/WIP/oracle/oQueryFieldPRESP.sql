/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 10/13/2021
   versions: 10.0.0.16
      issue: TWJ-5842
       desc: Add Query Builder item CM_APPR.PRESP
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o211013s';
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
		
		UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1 WHERE Q_ORDER > 33 AND Q_TYPE = 'CM';
        
        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(1319, 'RESPONSIBLE_APPRO', 'CM_APPR_GROUP', 'text', 'CM_APPR.PRESP', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', 1319, 34, 'CM_APPR_GROUP', 'text', NULL, NULL);
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;
		
		UPDATE Q_TYPE_FIELDS SET Q_ORDER = Q_ORDER + 1 WHERE Q_ORDER > 40 AND Q_TYPE = 'CM';
        
        BEGIN
            INSERT INTO Q_FIELD
            (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
            VALUES(1320, 'COMPLETED_BY', 'CM_TASK_GROUP', 'text', 'CM_TASK_PLAN.COMPLETED_BY', 'F');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN
            INSERT INTO Q_TYPE_FIELDS
            (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('CM', 1320, 41, 'CM_TASK_GROUP', 'text', NULL, NULL);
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

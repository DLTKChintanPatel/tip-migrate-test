/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 07/15/2022
   versions: 10.0.0.17
      issue: TWJ-8055
       desc: Add new record in Q_FIELD, Q_TYPE_FIELDS, Q_TYPE_QUICKFIELD table
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o220715b';
  res := update_begin_step(filename, '10.0.0.17');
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
            VALUES(1342, 'WORK_ORDER', 'TCM_VIEW_TRANS_INFO_GROUP', 'text', 'TCM_TRANSACTION.WORK_ORDER', 'T');
        EXCEPTION
		  WHEN DUP_VAL_ON_INDEX THEN
			NULL;
		END;
        
        BEGIN
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('TCM_VIEW_TRANS', 1342, 21, 'TCM_VIEW_TRANS_INFO_GROUP', 'textfind', NULL, 'workOrderFindForm');
        EXCEPTION
		  WHEN DUP_VAL_ON_INDEX THEN
			NULL;
		END;
		
		BEGIN
			INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
			VALUES('TCM_VIEW_TRANS', 1342, 6, 'textfind', NULL, 'workOrderFindForm');
		EXCEPTION
		  WHEN DUP_VAL_ON_INDEX THEN
			NULL;
		END;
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
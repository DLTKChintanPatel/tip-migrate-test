/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: mwi
       date: 10/06/2022
   versions: 10.0.0.17
      issue: TWJ-8505
       desc: Add next and last operation data query options to SFE Query By Work Order
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o221006b';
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
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('SFE_WO', 195, 350, 'SFE_TI_GROUP', 'textfindmru', 'operationMRU', 'OperationFind');
        EXCEPTION
		  WHEN DUP_VAL_ON_INDEX THEN
			NULL;
		END;
		
		BEGIN
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('SFE_WO', 196, 351, 'SFE_TI_GROUP', 'number', NULL, NULL);
        EXCEPTION
		  WHEN DUP_VAL_ON_INDEX THEN
			NULL;
		END;
		
		BEGIN
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('SFE_WO', 197, 352, 'SFE_TI_GROUP', 'number', NULL, NULL);
        EXCEPTION
		  WHEN DUP_VAL_ON_INDEX THEN
			NULL;
		END;
		
		BEGIN
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('SFE_WO', 198, 353, 'SFE_TI_GROUP', 'textfindmru', 'operationMRU', 'OperationFind');
        EXCEPTION
		  WHEN DUP_VAL_ON_INDEX THEN
			NULL;
		END;
		
		BEGIN
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('SFE_WO', 199, 354, 'SFE_TI_GROUP', 'number', NULL, NULL);
        EXCEPTION
		  WHEN DUP_VAL_ON_INDEX THEN
			NULL;
		END;
		
		BEGIN
            INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
            VALUES('SFE_WO', 200, 355, 'SFE_TI_GROUP', 'number', NULL, NULL);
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
/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 27/04/2023
   versions: 10.0.0.17
      issue: TWJ-8751
       desc: 
	   1. Add Next Work Center in SFE>Shop Floor Query Builder
	   2. Add Last Work Center in SFE>Shop Floor Query Builder
	   3. Add Project in SFE>Shop Floor Query Builder
       4. Add Planner Code in SFE>Shop Floor Query Builder
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
BEGIN
  filename := 'o230427b';
  res := update_BEGIN_step(filename, '10.0.0.17');
  IF res = 1 then
    BEGIN
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    END;
  Else
    BEGIN
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------

      BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES (1396, 'NEXT_WORK_CENTER', 'SFE_DL', 'text', 'gwopnwc.WORK_CENTER', 'T');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES ('SFE_WO', 1396, 4, 'SFE_DL', 'textfind', 'nextWorkCenterMRU', 'workCenterFindForm');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;

	BEGIN
        INSERT INTO Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_LEVEL, JOIN_TEXT)
	VALUES ('gwopnwc', 'SFE_WO', 1, 'JOIN G_WORK_ORDER_OPERATION_STEPS gwospnwc ON gwopnwc.WORK_ORDER = SN_TRANS_CURR.WORK_ORDER AND gwopnwc.STEP_ORDER = SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER AND gwopnwc.STEP_ORDER_SUB = SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER_SUB AND gwopnwc.BUSINESS_UNIT IN (:buList) AND gwopnwc.ROUTE_REV=(select MAX(GWOS.ROUTE_REV) from G_WORK_ORDER_OPERATION_STEPS GWOS where GWOS.GROUP_ID = gwopnwc.GROUP_ID AND GWOS.BUSINESS_UNIT = gwopnwc.BUSINESS_UNIT)');
    EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
    END;

      BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES (1397, 'LAST_WORK_CENTER', 'SFE_DL', 'text', 'gwoplwc.WORK_CENTER', 'T');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES ('SFE_WO', 1397, 5, 'SFE_DL', 'textfind', 'lastWorkCenterMRU', 'workCenterFindForm');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;

	BEGIN
        INSERT INTO Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_LEVEL, JOIN_TEXT)
	VALUES ('gwoplwc', 'SFE_WO', 1, 'JOIN G_WORK_ORDER_OPERATION_STEPS gwoplwc ON gwoplwc.WORK_ORDER = SN_TRANS_CURR.WORK_ORDER AND gwoplwc.STEP_ORDER = SN_TRANS_CURR.STEP_ORDER AND gwoplwc.STEP_ORDER_SUB = SN_TRANS_CURR.STEP_ORDER_SUB AND gwoplwc.BUSINESS_UNIT IN (:buList) AND gwoplwc.ROUTE_REV=(select MAX(GWOS.ROUTE_REV) from G_WORK_ORDER_OPERATION_STEPS GWOS where GWOS.GROUP_ID = gwoplwc.GROUP_ID AND GWOS.BUSINESS_UNIT = gwoplwc.BUSINESS_UNIT)');
    EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
    END;

      BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES (1398, 'PROJECT', 'SFE_DL', 'text', 'G_WORK_ORDERS.PROJECT', 'T');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES ('SFE_WO', 1398, 6, 'SFE_DL', 'textfind', 'projectMRU', 'projectFindForm');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;

      BEGIN
        INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES (1399, 'PLANNER_CODE', 'SFE_DL', 'text', 'G_WORK_ORDERS.PLANNER', 'T');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES ('SFE_WO', 1399, 7, 'SFE_DL', 'text', 'plannerMRU', NULL);
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;

	  BEGIN
		Execute Immediate 'ALTER TABLE Q_SAVED_QUERY ADD ADDITIONAL_PROPERTIES CLOB NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
		  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_END_step(filename);
	  commit;
	  
    END;
  END IF;	 
END;
/

Exit;  

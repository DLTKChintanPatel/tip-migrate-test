/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 02/15/2022
    versions: 10.0.0.17
      issue: TWJ-6145
       desc: Add Routing Number column in MFG Plan and work order
            Insert Route Number in MFG Plan Query builder
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  currQFieldId NUMBER;
  currQbOrderId NUMBER;
BEGIN
  filename := 'o220215a';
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
		Execute Immediate
		'ALTER TABLE G_MANUFACTURING_PLAN ADD ROUTE_NUMBER NUMERIC(10,0) DEFAULT ''1'' NOT NULL';
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;

	  BEGIN
		Execute Immediate
		'ALTER TABLE G_WORK_ORDERS ADD ROUTE_NUMBER NUMERIC(10,0) DEFAULT ''1''';
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
    
	  BEGIN
		Execute Immediate
		'ALTER TABLE G_MANUFACTURING_PLAN_AUDIT ADD ROUTE_NUMBER NUMERIC(10,0) DEFAULT ''1'' NOT NULL';
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;

	  BEGIN
		Execute Immediate
		'ALTER TABLE G_WORK_ORDERS_AUDIT ADD ROUTE_NUMBER NUMERIC(10,0) DEFAULT ''1''';
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	
	  currQFieldId := 1339;
    currQbOrderId := 18;


    BEGIN
      INSERT INTO Q_FIELD
        (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
      VALUES(currQFieldId, 'ROUTING_NUMBER', 'MANUFACTURING_PLAN_INFO_FIELDS', 'number', 'G_MANUFACTURING_PLAN.ROUTE_NUMBER', 'F');
      EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
                NULL;
    END;


    BEGIN
      INSERT INTO Q_TYPE_FIELDS
        (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
      VALUES('MANUFAC_PLAN', currQFieldId, currQbOrderId, 'MANUFACTURING_PLAN_INFO_FIELDS', 'number', NULL, NULL);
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
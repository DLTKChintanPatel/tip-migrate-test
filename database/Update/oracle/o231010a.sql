/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: TIP
       date: 10/10/2023
   versions: 10.17.1
      issue: 2019372
       desc: DB Compare mismatch issues
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  COUNT_INDEXES NUMBER;
  object_exists EXCEPTION;
  object_not_exists EXCEPTION;
  column_not_exists EXCEPTION;
  table_not_exists EXCEPTION;
  column_list_indexed EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_list_indexed, -1408);
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
  
BEGIN
  filename := 'o231010a';
  res := update_begin_step(filename, '10.17.1');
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
			Execute IMMEDIATE 'ALTER TABLE G_ALT_ITEM MODIFY R_STATUS DEFAULT ''A''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_ALT_ITEM MODIFY PREFERRED_PART DEFAULT ''T''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_UI_RECORDS_TO_ELEMENTS MODIFY IS_LOCKED DEFAULT (''F'')';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_UI_RECORDS_TO_ELEMENTS MODIFY CAN_FLOW_OVER DEFAULT (''F'')';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_VENDOR MODIFY R_STATUS DEFAULT ''A''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_VENDOR MODIFY SUBTIER_TYPE DEFAULT ''P''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_VENDOR_SITES MODIFY R_STATUS DEFAULT ''A''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_VENDOR_SITES MODIFY USE_FOR_REPORTS DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_WORK_ORDER_OPERATION_STEPS MODIFY ALT_OPERATION DEFAULT ''N''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_WORK_ORDER_OPERATION_STEPS MODIFY LAUNCH_EXTERNAL_TYPE DEFAULT ''N''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_WORK_ORDER_OPERATION_STEPS MODIFY R_STATUS DEFAULT ''A''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_WORK_ORDER_OPERATION_STEPS MODIFY OP_CONTROL_INSPECTION DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_WORK_ORDER_OPERATION_STEPS MODIFY OP_CONTROL_MANUFACTURING DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_WORK_ORDER_OPERATION_STEPS MODIFY OP_CONTROL_OSP DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
			execute immediate 
                'CREATE UNIQUE INDEX STG_GT_CAL_RECORD_PK ON STG_GT_CAL_RECORD (STG_GT_CAL_RECORD_ID)';
		    EXCEPTION
		    WHEN object_exists THEN
				NULL;
			WHEN column_list_indexed THEN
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
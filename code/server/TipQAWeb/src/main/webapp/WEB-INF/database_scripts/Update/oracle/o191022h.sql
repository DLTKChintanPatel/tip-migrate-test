DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o191022h';
  res := update_begin_step(filename, '10.0.0.07');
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
		  'ALTER TABLE STG_WO_PICK_LIST ADD LOCATOR_ID NUMBER(10,0)'; 
        EXCEPTION
        WHEN column_exists THEN
          NULL;
        END;
		
		BEGIN
		  Execute Immediate
		  'ALTER TABLE STG_WO_PICK_LIST ADD PROJECT_ID NUMBER(10,0)';
        EXCEPTION
        WHEN column_exists THEN
          NULL;
        END;
		
		BEGIN
		  Execute Immediate
		  'ALTER TABLE STG_WO_PICK_LIST ADD TASK_ID NUMBER(10,0)';
        EXCEPTION
        WHEN column_exists THEN
          NULL;
        END;
		
		BEGIN
		  Execute Immediate
		  'ALTER TABLE STG_WO_PICK_LIST ADD PLANNING_GROUP VARCHAR2(30 CHAR)';
        EXCEPTION
        WHEN column_exists THEN
          NULL;
        END;
		
		BEGIN
		  Execute Immediate
		  'ALTER TABLE STG_WO_PICK_LIST ADD TRANSACTION_ID NUMBER(10,0)';
        EXCEPTION
        WHEN column_exists THEN
          NULL;
        END;
		
		BEGIN
		  Execute Immediate
		  'ALTER TABLE G_WORK_ORDERS_PICK_LIST ADD LOCATOR_ID NUMBER(10,0)';
        EXCEPTION
        WHEN column_exists THEN
          NULL;
        END;
		
		BEGIN
		   Execute Immediate
		  'ALTER TABLE G_WORK_ORDERS_PICK_LIST ADD PROJECT_ID NUMBER(10,0)'; 
        EXCEPTION
        WHEN column_exists THEN
          NULL;
        END;
		
		BEGIN
		  Execute Immediate
		  'ALTER TABLE G_WORK_ORDERS_PICK_LIST ADD TASK_ID NUMBER(10,0)';
        EXCEPTION
        WHEN column_exists THEN
          NULL;
        END;
		
		BEGIN
		  Execute Immediate
		  'ALTER TABLE G_WORK_ORDERS_PICK_LIST ADD PLANNING_GROUP VARCHAR2(30 CHAR)';
        EXCEPTION
        WHEN column_exists THEN
          NULL;
        END;
		
		BEGIN
		  Execute Immediate
		  'ALTER TABLE G_WORK_ORDERS_PICK_LIST ADD TRANSACTION_ID NUMBER(10,0)';
        EXCEPTION
        WHEN column_exists THEN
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
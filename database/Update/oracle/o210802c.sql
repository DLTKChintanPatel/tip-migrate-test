/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 08/02/2021
   versions: 10.0.0.16
   issue: TWJ-3411
   desc:  Droping Unnecessary Columns from G_WORK_ORDER_OPERATION_STEPS  and STG_WORK_ORDER
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o210802c';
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
		  Execute Immediate 'ALTER TABLE G_WORK_ORDER_OPERATION_STEPS DROP COLUMN OPERATION_DESC';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
      
		BEGIN
		  Execute Immediate 'ALTER TABLE G_WORK_ORDER_OPERATION_STEPS DROP COLUMN WORK_ORDER_OPERATION_STEPS_ID';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE G_WORK_ORDER_OPERATION_STEPS DROP COLUMN TRANS_TYPE';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE G_WORK_ORDER_OPERATION_STEPS DROP COLUMN ERROR_CODE';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE G_WORK_ORDER_OPERATION_STEPS DROP COLUMN OPERATION_REMARKS';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE G_WORK_ORDER_OPERATION_STEPS DROP COLUMN ERROR_MSG';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE G_WORK_ORDER_OPERATION_STEPS DROP COLUMN WORK_ORDER_ROUTE_HEADER_ID';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_WORK_ORDER DROP COLUMN FACTORY_CODE';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_WORK_ORDER DROP COLUMN WO_ROUTING_TEMPLATE';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_WORK_ORDER DROP COLUMN WORK_ORDER_REVISION';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_WORK_ORDER DROP COLUMN PLAN_APPROVAL_STATUS';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_WORK_ORDER DROP COLUMN WO_ROUTING_TEMPLATE_REV';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_WORK_ORDER DROP COLUMN TEMPLATE_ROUTE_CODE_USED';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_WORK_ORDER DROP COLUMN TEMPLATE_ROUTE_NUMBER_USED';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_WORK_ORDER DROP COLUMN WO_PRIORITY';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_WORK_ORDER DROP COLUMN ROUTE_RELEASED';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_WORK_ORDER DROP COLUMN SN_PATTERN';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_WORK_ORDER DROP COLUMN CHANGE_EVENT_PARENT_WORK_ORDER';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_WORK_ORDER DROP COLUMN ADDDATE';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_WORK_ORDER DROP COLUMN WHO_MODIFIED_ROUTING';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_WORK_ORDER DROP COLUMN CUSTOMER_ID';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_WORK_ORDER DROP COLUMN SUBJOB_NUM';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_WORK_ORDER DROP COLUMN ROUTING_FROM_HOST';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_WORK_ORDER DROP COLUMN PLAN_NUMBER';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_WORK_ORDER DROP COLUMN ATTACHMENT_GRP';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_WORK_ORDER DROP COLUMN JOBDATE';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_WORK_ORDER DROP COLUMN PLAN_REVISION';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_WORK_ORDER DROP COLUMN PLANNING_APPROVAL_TYPE';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_WORK_ORDER DROP COLUMN CHANGE_EVENT_NUM';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_WORK_ORDER DROP COLUMN WO_OFFSET';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_WORK_ORDER DROP COLUMN DATE_MODIFIED_ROUTING';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_WORK_ORDER DROP COLUMN ROUTE_REV';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_WORK_ORDER DROP COLUMN TEMPLATE_ROUTE_REV_USED';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_WORK_ORDER DROP COLUMN ROUTE_TYPE';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE STG_WORK_ORDER DROP COLUMN TEMPLATE_ROUTING_SEQ_ID_USED';
		EXCEPTION
		  WHEN column_not_exists THEN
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
EXIT;
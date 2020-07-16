/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/14/2020
   versions: 10.0.0.14
      issue: TWJ-655
       desc: Increase length of PART_REVISION and equivalent fields in all the tables listed in the issue
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o200714c';
  res := update_begin_step(filename, '10.0.0.14');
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
		  'ALTER TABLE G_HOST_TRANS MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE G_ITEM_MASTER MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
		
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE G_LOT_TRANSACTIONS MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE G_MANUFACTURING_PLAN MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE G_MANUFACTURING_PLAN_AUDIT MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE G_REPAIR_ORDERS MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;

	  BEGIN
		  Execute Immediate
		  'ALTER TABLE G_SN_TRANSACTIONS MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE G_WORK_ORDERS MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE G_WORK_ORDERS_AUDIT MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE GT_MASTER MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE GT_MASTER_HIST MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE IP_CRITERIA MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE IP_CRITERIA_HIST MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE IP_FIRST_RECEIPT MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE IP_FIRST_RECEIPT_AUDIT MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN	  
		  Execute Immediate
		  'ALTER TABLE IP_RECORD MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;

	  BEGIN
		  Execute Immediate
		  'ALTER TABLE IP_RECORD_AUDIT MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE RI_CRITERIA MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE RI_FIRST_ARTICLE MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE RI_FIRST_ARTICLE_AUDIT MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;

	  BEGIN
		  Execute Immediate
		  'ALTER TABLE RI_FIRST_RCPT_HIST MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE RI_MASTER MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
      
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE RI_PO_LINE_ITEM MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE RI_PO_LINE_ITEM_AUDIT MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE RI_RECORD MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE RI_RECORD_AUDIT MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE RI_SKIP_LOT_HIST MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE SN_SPEC_INSTRUCTIONS MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE SN_TRANS_CURR MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE SN_TRANS_CURR_AUDIT MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE SPC_CRITERIA MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE SPC_CRITERIA_HIST MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE SPC_RESULT MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE SPC_SESSION MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE STG_GAGE_MASTER MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE STG_ITEM_MASTER MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE STG_LOT_TRANSACTIONS MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE STG_PO_LINE_ITEM MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE STG_RECEIVER MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE STG_REPAIR_ORDER MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE STG_SN_TRANSACTIONS MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE STG_SPECIFIC_CRITERIA MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE STG_WORK_ORDER MODIFY PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE SN_TRANS_HIST MODIFY INSPECT_PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE SN_TRANS_HIST MODIFY PART_REV VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE SN_TRANS_HIST_AUDIT MODIFY INSPECT_PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE SN_TRANS_HIST_AUDIT MODIFY PART_REV VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE STG_BOM_LOWER MODIFY LL_PART_REV VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE SN_LOWER_LEVEL MODIFY LL_PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE G_ALT_ITEM MODIFY MFG_PART_REV VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE G_ALT_ITEM MODIFY SUPPLIER_PART_REV VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE INT_SN_TRANS_TMP MODIFY PART_REV VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE RI_SETUP MODIFY SUBST_PART_REV VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE SN_SETUP MODIFY SUBST_PART_REV VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE SN_SETUP MODIFY SUBST_PART_REV_SPEC_INST VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE IP_FIRST_RECEIPT MODIFY SUPERSEDED_PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE IP_FIRST_RECEIPT_AUDIT MODIFY SUPERSEDED_PART_REVISION VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE SN_BOM_UPPER MODIFY UL_PART_REV VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE SN_UPPER_LEVEL MODIFY UL_PART_REV VARCHAR2(20 CHAR)';
		  EXCEPTION
			WHEN column_not_exists THEN
				NULL;
	  END;
	  
	  BEGIN
		  Execute Immediate
		  'ALTER TABLE STG_BOM_UPPER MODIFY UL_PART_REV VARCHAR2(20 CHAR)';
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

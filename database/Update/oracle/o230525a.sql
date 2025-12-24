/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 05/25/2023
   versions: 10.0.0.17
      issue: TWJ-8751
       desc: Update JOIN_TEXT of Q_JOIN table for JOIN_TABLE = gwopnwc and Q_TYPE = SFE_WO
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o230525a';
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
		-- Conditional logic for renamed column: ROUTE_REV → AUDIT_TRAIL_REVISION
		DECLARE
		  v_use_new_names NUMBER := 0;
		  v_newJoinText VARCHAR2(4000);
		  v_oldJoinText VARCHAR2(4000);
		BEGIN
		  SELECT COUNT(*) INTO v_use_new_names
		  FROM user_tab_columns
		  WHERE table_name = 'G_WORK_ORDER_OPERATION_STEPS' AND column_name = 'AUDIT_TRAIL_REVISION';

		  IF v_use_new_names > 0 THEN
		    v_newJoinText := 'JOIN G_WORK_ORDER_OPERATION_STEPS gwopnwc ON gwopnwc.WORK_ORDER = SN_TRANS_CURR.WORK_ORDER AND gwopnwc.STEP_ORDER = SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER AND gwopnwc.STEP_ORDER_SUB = SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER_SUB AND gwopnwc.BUSINESS_UNIT IN (:buList) AND gwopnwc.AUDIT_TRAIL_REVISION=(select MAX(GWOS.AUDIT_TRAIL_REVISION) from G_WORK_ORDER_OPERATION_STEPS GWOS where GWOS.GROUP_ID = gwopnwc.GROUP_ID AND GWOS.BUSINESS_UNIT = gwopnwc.BUSINESS_UNIT)';
		    v_oldJoinText := 'JOIN G_WORK_ORDER_OPERATION_STEPS gwospnwc ON gwopnwc.WORK_ORDER = SN_TRANS_CURR.WORK_ORDER AND gwopnwc.STEP_ORDER = SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER AND gwopnwc.STEP_ORDER_SUB = SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER_SUB AND gwopnwc.BUSINESS_UNIT IN (:buList) AND gwopnwc.AUDIT_TRAIL_REVISION=(select MAX(GWOS.AUDIT_TRAIL_REVISION) from G_WORK_ORDER_OPERATION_STEPS GWOS where GWOS.GROUP_ID = gwopnwc.GROUP_ID AND GWOS.BUSINESS_UNIT = gwopnwc.BUSINESS_UNIT)';
		    Execute Immediate
		    'UPDATE Q_JOIN SET JOIN_TEXT = ''' || v_newJoinText || '''
		    WHERE JOIN_TABLE = ''gwopnwc'' AND Q_TYPE = ''SFE_WO''
		    AND JOIN_TEXT = ''' || v_oldJoinText || ''' ';
		  ELSE
		    v_newJoinText := 'JOIN G_WORK_ORDER_OPERATION_STEPS gwopnwc ON gwopnwc.WORK_ORDER = SN_TRANS_CURR.WORK_ORDER AND gwopnwc.STEP_ORDER = SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER AND gwopnwc.STEP_ORDER_SUB = SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER_SUB AND gwopnwc.BUSINESS_UNIT IN (:buList) AND gwopnwc.ROUTE_REV=(select MAX(GWOS.ROUTE_REV) from G_WORK_ORDER_OPERATION_STEPS GWOS where GWOS.GROUP_ID = gwopnwc.GROUP_ID AND GWOS.BUSINESS_UNIT = gwopnwc.BUSINESS_UNIT)';
		    v_oldJoinText := 'JOIN G_WORK_ORDER_OPERATION_STEPS gwospnwc ON gwopnwc.WORK_ORDER = SN_TRANS_CURR.WORK_ORDER AND gwopnwc.STEP_ORDER = SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER AND gwopnwc.STEP_ORDER_SUB = SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER_SUB AND gwopnwc.BUSINESS_UNIT IN (:buList) AND gwopnwc.ROUTE_REV=(select MAX(GWOS.ROUTE_REV) from G_WORK_ORDER_OPERATION_STEPS GWOS where GWOS.GROUP_ID = gwopnwc.GROUP_ID AND GWOS.BUSINESS_UNIT = gwopnwc.BUSINESS_UNIT)';
		    Execute Immediate
		    'UPDATE Q_JOIN SET JOIN_TEXT = ''' || v_newJoinText || '''
		    WHERE JOIN_TABLE = ''gwopnwc'' AND Q_TYPE = ''SFE_WO''
		    AND JOIN_TEXT = ''' || v_oldJoinText || ''' ';
		  END IF;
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
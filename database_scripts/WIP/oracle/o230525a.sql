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
		Execute Immediate
		'UPDATE Q_JOIN SET JOIN_TEXT = ''JOIN G_WORK_ORDER_OPERATION_STEPS gwopnwc ON gwopnwc.WORK_ORDER = SN_TRANS_CURR.WORK_ORDER AND gwopnwc.STEP_ORDER = SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER AND gwopnwc.STEP_ORDER_SUB = SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER_SUB AND gwopnwc.BUSINESS_UNIT IN (:buList) AND gwopnwc.ROUTE_REV=(select MAX(GWOS.ROUTE_REV) from G_WORK_ORDER_OPERATION_STEPS GWOS where GWOS.GROUP_ID = gwopnwc.GROUP_ID AND GWOS.BUSINESS_UNIT = gwopnwc.BUSINESS_UNIT)'' 
        WHERE JOIN_TABLE = ''gwopnwc'' AND Q_TYPE = ''SFE_WO'' 
        AND JOIN_TEXT = ''JOIN G_WORK_ORDER_OPERATION_STEPS gwospnwc ON gwopnwc.WORK_ORDER = SN_TRANS_CURR.WORK_ORDER AND gwopnwc.STEP_ORDER = SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER AND gwopnwc.STEP_ORDER_SUB = SN_TRANS_CURR.NEXT_OPERATION_STEP_ORDER_SUB AND gwopnwc.BUSINESS_UNIT IN (:buList) AND gwopnwc.ROUTE_REV=(select MAX(GWOS.ROUTE_REV) from G_WORK_ORDER_OPERATION_STEPS GWOS where GWOS.GROUP_ID = gwopnwc.GROUP_ID AND GWOS.BUSINESS_UNIT = gwopnwc.BUSINESS_UNIT)'' ';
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
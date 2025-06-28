/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 07/23/2020
   versions: 10.0.0.14
   issue: TWJ-233
   desc: UPDATE JOIN_TEXT FOR SFE_WORK_ORDER_GROUPS IN Q_JOIN
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
BEGIN
  filename := 'o200723a';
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
	  select count(1) INTO cnt from q_join where join_table = 'SFE_WORK_ORDER_GROUPS' and q_type = 'SFE_WO' and join_level = 2;
	  IF cnt < 1 THEN
	  BEGIN
			insert into q_join (join_table, q_type, join_text, join_level) values('SFE_WORK_ORDER_GROUPS', 'SFE_WO', 'JOIN SFE_WORK_ORDER_GROUPS ON SFE_WORK_ORDER_GROUPS.SNSN = (SELECT MIN(STEP_SN) FROM G_WORK_ORDER_OPERATION_STEPS WOS_B WHERE WOS_B.OPERATION_CODE = WOS.OPERATION_CODE AND WOS_B.STEP_ORDER = WOS.STEP_ORDER AND WOS_B.STEP_ORDER_SUB = WOS.STEP_ORDER_SUB AND WOS_B.BUSINESS_UNIT = WOS.BUSINESS_UNIT)', 2);
	  End;
	  ELSE
	  Begin
		  UPDATE q_join SET join_text = 'JOIN SFE_WORK_ORDER_GROUPS ON SFE_WORK_ORDER_GROUPS.SNSN = (SELECT MIN(STEP_SN) FROM G_WORK_ORDER_OPERATION_STEPS WOS_B WHERE WOS_B.OPERATION_CODE = WOS.OPERATION_CODE AND WOS_B.STEP_ORDER = WOS.STEP_ORDER AND WOS_B.STEP_ORDER_SUB = WOS.STEP_ORDER_SUB AND WOS_B.BUSINESS_UNIT = WOS.BUSINESS_UNIT)' 
		  WHERE join_table = 'SFE_WORK_ORDER_GROUPS' and q_type = 'SFE_WO' and join_level = 2;
	  end;
	  END IF;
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
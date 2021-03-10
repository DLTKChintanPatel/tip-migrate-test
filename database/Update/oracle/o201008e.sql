/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: mwi
       date: 10/08/2020
   versions: 10.0.0.15
      issue: TWJ-1813
       desc: Populating NC_TYPE_EXT and NC_TYPE_EXT_HIST with missing records.
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o201008e';
  res := update_begin_step(filename, '10.0.0.15');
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
	  INSERT INTO NC_TYPE_EXT (NC_TYPE_PK, BUSINESS_UNIT, TYPE_CODE, LOCK_COMMODITY, COMMODITY_VALIDATE, ENDUSE_PART_MODEL_VALIDATE, LOCK_PART_FAM, GT_COMM_REF_VALIDATE, LOCK_PROD_GROUP, LOCK_PROD_SUBGROUP, LOCK_NC_RELEASE_NUM, LOCK_STEP_ORDER, LOCK_SUBSTEP_ORDER, LOCK_NC_END_ITEM_SN, FORCE_DEFECT_LOC, NOTI_TEMPLT_ESCALATION, NOTI_TEMPLT_ASSIGNED, NOTI_TEMPLT_APPROVED, NOTI_TEMPLT_TASK_COMPLETED, USE_EMAIL_FOR_NC, USE_EMAIL_FOR_APPROVED, USE_EMAIL_FOR_TASK_COMPLETED, NOTI_TEMPLT_WARN_USER, NOTI_TEMPLT_REASSIGNED, LOCK_PN_REV_FLD_GEN, EDIT_DATE_DUE_WO_REVERSE, APPLIES_TO_SFE_IP, APPLIES_TO_SFE_SN, APPLIES_TO_SHOP_FLOOR, EDIT_CUSTOMER_WO_REVERSE, OWNER_VALIDATE) 
	  SELECT NC_TYPE_PK, BUSINESS_UNIT, TYPE_CODE, 'F', 'O', 'O', 'F', 'O', 'F', 'F', 'F', 'F', 'F', 'F', 'F', 'Default NC Escalation Template', 'Default NC Escalation Template', 'Default NC Escalation Template', 'Default NC Escalation Template', 'T', 'T', 'T', 'Default NC Escalation Template', 'Default NC Notification Template', 'F', 'F', 'F', 'F', 'F', 'F', 'O'
	  FROM NC_TYPE
	  WHERE NC_TYPE_PK NOT IN (SELECT NC_TYPE_PK FROM NC_TYPE_EXT);

	  INSERT INTO NC_TYPE_EXT_HIST (NC_TYPE_HIST_PK, NC_TYPE_PK, TYPE_REV, BUSINESS_UNIT, TYPE_CODE, LOCK_COMMODITY, COMMODITY_VALIDATE, ENDUSE_PART_MODEL_VALIDATE, LOCK_PART_FAM, GT_COMM_REF_VALIDATE, LOCK_PROD_GROUP, LOCK_PROD_SUBGROUP, LOCK_NC_RELEASE_NUM, LOCK_STEP_ORDER, LOCK_SUBSTEP_ORDER, LOCK_NC_END_ITEM_SN, FORCE_DEFECT_LOC, NOTI_TEMPLT_ESCALATION, NOTI_TEMPLT_ASSIGNED, NOTI_TEMPLT_APPROVED, NOTI_TEMPLT_TASK_COMPLETED, USE_EMAIL_FOR_NC, USE_EMAIL_FOR_APPROVED, USE_EMAIL_FOR_TASK_COMPLETED, NOTI_TEMPLT_WARN_USER, NOTI_TEMPLT_REASSIGNED, LOCK_PN_REV_FLD_GEN, EDIT_DATE_DUE_WO_REVERSE, APPLIES_TO_SFE_IP, APPLIES_TO_SFE_SN, APPLIES_TO_SHOP_FLOOR, EDIT_CUSTOMER_WO_REVERSE, OWNER_VALIDATE) 
	  SELECT NC_TYPE_HIST_PK, NC_TYPE_PK, TYPE_REV, BUSINESS_UNIT, TYPE_CODE, 'F', 'O', 'O', 'F', 'O', 'F', 'F', 'F', 'F', 'F', 'F', 'F', 'Default NC Escalation Template', 'Default NC Escalation Template', 'Default NC Escalation Template', 'Default NC Escalation Template', 'T', 'T', 'T', 'Default NC Escalation Template', 'Default NC Notification Template', 'F', 'F', 'F', 'F', 'F', 'F', 'O'
	  FROM NC_TYPE_HIST
	  WHERE NC_TYPE_HIST_PK NOT IN (SELECT NC_TYPE_HIST_PK FROM NC_TYPE_EXT_HIST)
	  AND NC_TYPE_PK is not null;
		
        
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
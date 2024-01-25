/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Chintan
       date: 12/01/2021
   versions: 10.0.0.16
      issue: TWJ-5802
      desc:  Create index IP_SAMP_LEVEL003 on IP_SAMP_LEVEL.
			 Create index IP_SAMPLEVELHIST002 on IP_SAMP_LEVEL_HIST.
			 Create index IP_NUM_RESULT003, IP_NUM_RESULT004, IP_NUM_RESULT005 on IP_NUM_RESULT.
			 Create index IP_PGRP_TO_CRIT002 on IP_PGRP_TO_CRIT.
			 Create index IPPROCESSTOCRIT002 on IP_PROCESS_TO_CRIT.
			 Create index IP_RECORD007 on IP_RECORD.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o211201b';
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
      Execute Immediate 'CREATE INDEX "IP_SAMP_LEVEL003" ON "IP_SAMP_LEVEL" ("PLAN_CODE", "IP_MASTER_PK", "BUSINESS_UNIT", "CURR_LVL_REV")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      Execute Immediate 'CREATE INDEX "IP_SAMPLEVELHIST002" ON "IP_SAMP_LEVEL_HIST" ("PLAN_CODE", "IP_MASTER_PK", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;

	BEGIN
      Execute Immediate 'CREATE INDEX "IP_NUM_RESULT003" ON "IP_NUM_RESULT" ("IPSN", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      Execute Immediate 'CREATE INDEX "IP_NUM_RESULT004" ON "IP_NUM_RESULT" ("BUSINESS_UNIT", "CRIT_CODE", "IPSN", "CRIT_SN", "SERIAL_NUM", "PIECE", "MEASUREMENT_TYPE")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      Execute Immediate 'CREATE INDEX "IP_NUM_RESULT005" ON "IP_NUM_RESULT" ("IPSN", "BUSINESS_UNIT", "R_STATUS", "CRIT_CODE", "CRIT_SN", "CRIT_TYPE")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      Execute Immediate 'CREATE INDEX "IP_PGRP_TO_CRIT002" ON "IP_PGRP_TO_CRIT" ("PART_GROUP", "CRIT_CODE", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      Execute Immediate 'CREATE INDEX "IPPROCESSTOCRIT002" ON "IP_PROCESS_TO_CRIT" ("PROCESS_CODE", "CRIT_CODE", "BUSINESS_UNIT")';
      EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      Execute Immediate 'CREATE INDEX "IP_RECORD007" ON "IP_RECORD" ("WORK_ORDER", "BUSINESS_UNIT", "OPERATION_CODE", "STEP_ORDER")';
      EXCEPTION
      WHEN object_exists THEN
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

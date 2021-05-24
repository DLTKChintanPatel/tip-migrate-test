/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/23/2020
   versions: 10.0.0.15
      issue: TWJ-1016
       desc: Migrate SR_P_CODES records to SR_P_CODES_HIST
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o200923b';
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
    INSERT INTO SR_P_CODES_HIST
      (PROCESS_CODE, SUPPLIER_NUMBER, ADD_DATE, STATUS, LOGIN_ID, R_STATUS, BUSINESS_UNIT, SITE_CODE, PROCESS_MTSN, ATTACHMENT_GRP, ORIG_BUSINESS_UNIT, SR_P_CODES_PK, SUPPLIER_REVISION)
    SELECT PROCESS_CODE, SUPPLIER_NUMBER, ADD_DATE, STATUS, LOGIN_ID, R_STATUS, spc.BUSINESS_UNIT, SITE_CODE, PROCESS_MTSN, ATTACHMENT_GRP, ORIG_BUSINESS_UNIT, SR_P_CODES_PK, COALESCE(LATEST_HIST.SUPPLIER_REVISION, 1) SUPPLIER_REVISION
    FROM SR_P_CODES spc
      LEFT JOIN (SELECT MAX(G_VENDOR_HIST.SUPPLIER_REVISION) as SUPPLIER_REVISION, V_NUMBER, BUSINESS_UNIT
      FROM G_VENDOR_HIST
      GROUP BY V_NUMBER , BUSINESS_UNIT) as LATEST_HIST
      ON spc.SUPPLIER_NUMBER = LATEST_HIST.V_NUMBER AND spc.BUSINESS_UNIT = LATEST_HIST.BUSINESS_UNIT
    WHERE spc.SR_P_CODES_PK NOT IN (SELECT DISTINCT SR_P_CODES_HIST.SR_P_CODES_PK FROM SR_P_CODES_HIST);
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
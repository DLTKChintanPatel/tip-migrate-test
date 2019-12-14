/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Badri
       date: 10/24/2019
   versions: WEB
      issue: 38559
       desc: Populate missing records in SN_SPEC_INSTRUCTIONS_EXT 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o191024a';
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
	  Execute Immediate
	  'INSERT INTO SN_SPEC_INSTRUCTIONS_EXT (PLAN_NUMBER, PLAN_REVISION, PLAN_APPROVAL_STATUS, SPEC_INST_SN, SPEC_INST_REV, BUSINESS_UNIT, SN_SPEC_INSTRUCTIONS_PK) SELECT 0, 0, ''APPROVED'', SPEC_INST_SN, SPEC_INST_REV, BUSINESS_UNIT, SN_SPEC_INSTRUCTIONS_PK FROM SN_SPEC_INSTRUCTIONS WHERE SN_SPEC_INSTRUCTIONS_PK NOT IN (SELECT SN_SPEC_INSTRUCTIONS_PK FROM SN_SPEC_INSTRUCTIONS_EXT)';

	  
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

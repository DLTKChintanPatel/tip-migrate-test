/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 01/05/2021
   versions: 10.0.0.15
      issue: TWJ-2258
       desc: Remove bad data from SN_UPPER_LEVEL table 
*/

set serveroutput on;


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o210105a';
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
			UPDATE SN_UPPER_LEVEL  SET R_STATUS = 'I'
			WHERE UL_REV < ( 
				SELECT MAX(UL_REV) FROM SN_UPPER_LEVEL B 
				WHERE SN_UPPER_LEVEL.ULSN = B.ULSN
				AND SN_UPPER_LEVEL.BUSINESS_UNIT = B.BUSINESS_UNIT
			);
      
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
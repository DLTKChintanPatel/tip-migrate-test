/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 02/10/2021
   versions: 10.0.0.16
      issue: TWJ-3768
       desc: Insert associated rows from RI_TRANSACT to RI_SERIAL table if the row is not already present in RI_SERIAL table. 
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o210210a';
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
    Execute Immediate
		'INSERT INTO RI_SERIAL (RECEIVER_NUM, PART_NUMBER, RI_SERIAL_SN, RI_STATUS, R_STATUS, BUSINESS_UNIT)
    SELECT DISTINCT rt.RECEIVER_NUM, rt.PART_NUMBER, rt.BEGINNING_SN, ''O'', ''A'', rt.BUSINESS_UNIT
    FROM RI_TRANSACT rt 
    LEFT JOIN RI_SERIAL rs 
    ON rt.RECEIVER_NUM = rs.RECEIVER_NUM 
    AND rt.PART_NUMBER = rs.PART_NUMBER 
    AND rt.BEGINNING_SN = rs.RI_SERIAL_SN 
    AND rt.BUSINESS_UNIT = rs.BUSINESS_UNIT 
    WHERE rt.BEGINNING_SN IS NOT NULL
    AND rt.R_STATUS = ''A''
    AND rs.RI_SERIAL_PK IS NULL';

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
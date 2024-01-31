/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Niraj J Patel
       date: 12/10/2019
   versions: 10.0.0.08
      issue: 38789
       desc: Need ability to capture data per serial
 New Fields: SN_TRANS_HIST_SNSN	, SERIAL_NUM
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o191210a';
  res := update_begin_step(filename, '10.0.0.08');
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
		  'ALTER TABLE SN_CUST_DATA_CALC_HIST ADD SN_TRANS_HIST_SNSN number(10, 0)';
	    EXCEPTION
	    WHEN column_exists THEN
	      NULL;
	    END;
		BEGIN
		  Execute Immediate
		  'ALTER TABLE SN_CUST_DATA_CALC_HIST ADD SERIAL_NUM varchar2(40 char)';
	    EXCEPTION
	    WHEN column_exists THEN
	      NULL;
	    END;
		
		Execute Immediate
		'UPDATE SN_CUST_DATA_CALC_HIST SET SN_TRANS_HIST_SNSN = 0';
		Execute Immediate
		'ALTER TABLE SN_CUST_DATA_CALC_HIST modify (SN_TRANS_HIST_SNSN not null)';
		
		
		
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
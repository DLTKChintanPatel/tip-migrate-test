/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Noah Ratzburg
       date: 02/17/2023
   versions: 10.0.0.17
      issue: TWJ-9471
       desc: Add column MFG_PCT_COMPLETE to SN_TRANS_HIST table NUMERIC max length 3, decimal precision 0.
			 This field is to have a default value of 0.
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o230217a';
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
		BEGIN
		  Execute Immediate
		  'alter table SN_TRANS_HIST add MFG_PCT_COMPLETE number(3,0) default 0'; 
        EXCEPTION
        WHEN column_exists THEN
          NULL;
		END;  
		
        BEGIN		
		  Execute Immediate
		  'alter table SN_TRANS_HIST_AUDIT add MFG_PCT_COMPLETE number(3,0) default 0'; 
        EXCEPTION
        WHEN column_exists THEN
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
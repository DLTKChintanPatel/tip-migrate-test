/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: tab
   date: 09/01/2020
   versions: 10.0.0.15
   issue: TWJ-1010
   desc: Expand GT_MASTER.ACCURACY to 50 characters
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
BEGIN
  filename := 'o200901a';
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
	  
    BEGIN
      EXECUTE IMMEDIATE 'ALTER TABLE GT_MASTER MODIFY ACCURACY VARCHAR2(50 CHAR)';
      EXECUTE IMMEDIATE 'ALTER TABLE GT_MASTER_HIST MODIFY ACCURACY VARCHAR2(50 CHAR)';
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
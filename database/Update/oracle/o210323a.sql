/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 03/23/2021
   versions: 10.0.0.16
   issue: TWJ-4554
   desc: Increase field size for LL_DESIGN_REVISION to 20 in SN_LOWER_LEVEL table.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  
BEGIN
  filename := 'o210323a';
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
		    Execute Immediate 'ALTER TABLE SN_LOWER_LEVEL MODIFY LL_DESIGN_REVISION VARCHAR2(20 CHAR)';
      EXCEPTION
          WHEN column_not_exists THEN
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

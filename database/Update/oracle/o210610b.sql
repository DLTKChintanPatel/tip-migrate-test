/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 06/10/2021
   versions: 10.0.0.16
   issue: TWJ-1695
   desc:  Added new column ALLOW_USER_TO_EDIT_SRC_INSP to RI_PWADMIN to table and assign default Value 'T'
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o210610b';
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
	 
	  
	  EXECUTE IMMEDIATE
	  'UPDATE RI_PWADMIN set ALLOW_USER_TO_EDIT_SRC_INSP = ''T'' where ALLOW_USER_TO_EDIT_SRC_INSP is null';
	  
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
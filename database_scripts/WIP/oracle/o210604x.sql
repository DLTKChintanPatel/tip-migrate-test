/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Chintan
   date: 06/04/2021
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
  filename := 'o210604x';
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
		Execute Immediate
		'ALTER table RI_PWADMIN add ALLOW_USER_TO_EDIT_SRC_INSP VARCHAR2(1 CHAR) DEFAULT ''T''';
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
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
/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 08/20/2021
   versions: 10.0.0.16
   issue: TWJ-2283
   desc:  Add ALW_EDIT_ROUTE_INSP_STEP_ONLY Column in SFE_PWADMIN table
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o210820a';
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
	      Execute Immediate 'alter table SFE_PWADMIN add ALW_EDIT_ROUTE_INSP_STEP_ONLY varchar2(1 char) default ''F''';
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
EXIT;
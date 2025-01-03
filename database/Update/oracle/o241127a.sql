/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 11/27/2024
   versions: 10.19
   issue: 2260166
   desc:  Fixing DATE_IS_BETWEEN queries for the Date query operation.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o241127a';
  res := update_begin_step(filename, '10.19');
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
			UPDATE Q_OPERATION SET TEMPLATE = '(col >= snip AND col <= snip2)' WHERE ID = 104;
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
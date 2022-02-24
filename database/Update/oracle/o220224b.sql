/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 02/24/2022
   versions: 10.0.0.17
      issue: TWJ-7578
       desc: Update Template of Q_OPERATION table for Text not containing, 
			text does not start with, text does not end with snippets.
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o220224b';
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
			UPDATE Q_OPERATION SET TEMPLATE = '(col not like ''snip%'' or col is null)' WHERE ID = 7;
		END;
		
		BEGIN
			UPDATE Q_OPERATION SET TEMPLATE = '(col not like ''%snip%'' or col is null)' WHERE ID = 8;
		END;
		
		BEGIN
			UPDATE Q_OPERATION SET TEMPLATE = '(col not like ''%snip'' or col is null)' WHERE ID = 9;
		END;
		
		BEGIN
			UPDATE Q_OPERATION SET TEMPLATE = '(col not like ''snip%'' or col is null)' WHERE ID = 37;
		END;
		
		BEGIN
			UPDATE Q_OPERATION SET TEMPLATE = '(col not like ''%snip%'' or col is null)' WHERE ID = 38;
		END;
		
		BEGIN
			UPDATE Q_OPERATION SET TEMPLATE = '(col not like ''%snip'' or col is null)' WHERE ID = 39;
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
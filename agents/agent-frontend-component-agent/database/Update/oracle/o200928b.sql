/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley 
       date: 09/28/2020
   versions: 10.0.0.15
      issue: TWJ-1320
      desc: Fast Find and Query Builder 'Contained in List' not always showing list of values - Module Code
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o200928b';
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
        UPDATE Q_CHOICE SET Q_VALUE = 'N/A' WHERE OP_ID = 328 AND Q_ORDER = 1;
	  END;
	  
	  BEGIN
        UPDATE Q_CHOICE SET Q_VALUE = 'AM' WHERE OP_ID = 328 AND Q_ORDER = 2;
	  END;
	  
	  BEGIN
        UPDATE Q_CHOICE SET Q_VALUE = 'RI' WHERE OP_ID = 328 AND Q_ORDER = 3;
	  END;
	  
	  BEGIN
        UPDATE Q_CHOICE SET Q_VALUE = 'PO' WHERE OP_ID = 328 AND Q_ORDER = 4;
	  END;
	  
	  BEGIN
        UPDATE Q_OPERATION SET TEMPLATE = '( col in (snip) OR col IS NULL )' WHERE ID = 328;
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
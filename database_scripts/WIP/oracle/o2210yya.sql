/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 10/11/2022
   versions: 10.0.0.17
      issue: TWJ-8168
       desc: Update Q_CHOICE table so that Work Order Status options show proper labels  	
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o2210XXa';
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
        UPDATE Q_CHOICE SET DISPLAY_KEY = 'RELEASED' WHERE OP_ID = 202 AND Q_VALUE = 'REL';
	  END;
	  
	  BEGIN
        UPDATE Q_CHOICE SET DISPLAY_KEY = 'STARTED' WHERE OP_ID = 202 AND Q_VALUE = 'WIP';
	  END;
	  
	  BEGIN
        UPDATE Q_CHOICE SET DISPLAY_KEY = 'CANCELLED', Q_ORDER = 4 WHERE OP_ID = 202 AND Q_VALUE = 'CLS';
	  END;

      BEGIN
            INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
            VALUES(202, 3, 'CMP', 'COMPLETE');
        EXCEPTION
		  WHEN DUP_VAL_ON_INDEX THEN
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
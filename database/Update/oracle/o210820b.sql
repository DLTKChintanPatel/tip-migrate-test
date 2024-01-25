/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 08/20/2021
   versions: 10.0.0.16
      issue: TWJ-832
       desc: Fix the Task Assigned To query field for FME.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o210820b';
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
    
      UPDATE Q_FIELD SET DB_FIELD = 'FME_TASK_PLAN.ASSIGN_TO' WHERE ID = 1140;

      UPDATE Q_FIELD SET DB_FIELD = 'FME_TASK_PLAN.ASSIGN_TO' WHERE ID = 1141;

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
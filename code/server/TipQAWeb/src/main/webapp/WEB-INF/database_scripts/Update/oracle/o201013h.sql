/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K.
       date: 10/13/2020
   versions: 10.0.0.15
      issue: TWJ-1920
       desc: Problem with Operation Code 
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o201013h';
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

        UPDATE Q_FIELD SET FORCE_UPPER = 'T' WHERE ID = 195;  -- SN_TRANS_CURR.LAST_OPERATION	F
        UPDATE Q_FIELD SET FORCE_UPPER = 'T' WHERE ID = 198;  -- SN_TRANS_CURR.NEXT_OPERATION	F
        UPDATE Q_FIELD SET FORCE_UPPER = 'T' WHERE ID = 218;  -- NONCONFORM.OPERATION_CODE	F
        UPDATE Q_FIELD SET FORCE_UPPER = 'T' WHERE ID = 520;  -- IP_RECORD.OPERATION_CODE	F
        UPDATE Q_FIELD SET FORCE_UPPER = 'T' WHERE ID = 701;  -- SN_UPPER_LEVEL.UL_OPERATION	F
        UPDATE Q_FIELD SET FORCE_UPPER = 'T' WHERE ID = 844;  -- RI_RECORD.CURRENT_OPERATION	F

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
/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 04/12/2021
   versions: 10.0.0.16
      issue: TWJ-4577
       desc: Add APQ Task Schedule Status in APQ Find Query
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  currId NUMBER;
  qOpId NUMBER;
BEGIN
  filename := 'o210412b';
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

		-- Delete SQL only for MSSQL script, since it was mistakenly added only in MSSQL database but not in Oracle --
		

        BEGIN
            INSERT INTO Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME) VALUES('APQ', 1042, 14, 'apqTskScheduleStatus');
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
/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 04/09/2021
   versions: 10.0.0.16
      issue: TWJ-4645
       desc: Update Q_FIELD record for ID 660 and insert record into Q_JOIN table for TM_PERSONNEL_BUM_JOB table.
 New Fields: 
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
BEGIN
  filename := 'o210409b';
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

        update q_field set db_field = 'TM_PERSONNEL_BUM_JOB.JOB_CODE' where id = 660;

        select count(1) INTO cnt from q_join where join_table = 'TM_PERSONNEL_BUM_JOB' and q_type = 'TM_PM' and join_level = 1;
        IF cnt < 1 THEN
        BEGIN
          insert into q_join (join_table, q_type, join_level, join_text) 
          values('TM_PERSONNEL_BUM_JOB', 'TM_PM', 1, ' JOIN TM_PERSONNEL_BUM_JOB ON TM_PERSONNEL.PISN = TM_PERSONNEL_BUM_JOB.PISN ');
        End;
        END IF;
		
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
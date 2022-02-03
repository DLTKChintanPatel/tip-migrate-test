/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 01/12/2022
   versions: 10.0.0.16
      issue: TWJ-6536
	  desc:  Update DB_Field for DUE_DATE for FME Process query
 New Fields: 
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
BEGIN
  filename := 'o220112b';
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
	  
	select count(1) INTO cnt from q_field where id = 1134 AND DB_FIELD = 'FME_RECORD.DATE_DUE';
	if cnt > 0 then
    BEGIN
        update q_field set DB_FIELD = 'FME_RECORD.DUE_DATE' where id = 1134;
    END;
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
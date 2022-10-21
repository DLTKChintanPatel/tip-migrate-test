/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 21/10/2022
   versions: 10.0.0.17
      issue: TWJ-8214
       desc: Remove suplicate STORAGE_LOCATION from table Q_FIELD and Q_TYPE_FIELDS
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o221021a';
  res := update_BEGIN_step(filename, '10.0.0.17');
  IF res = 1 then
    BEGIN
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    END;
  Else
    BEGIN
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
      Delete From Q_FIELD Where ID In (753, 769);
      Delete From Q_TYPE_FIELDS Where Q_FIELD_ID In (753, 769);

		  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_END_step(filename);
	  commit;
	  
    END;
  END IF;	 
END;
/

Exit;  
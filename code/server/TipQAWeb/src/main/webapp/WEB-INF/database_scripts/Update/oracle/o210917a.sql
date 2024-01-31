/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/17/2021
   versions: WEB
      issue: TWJ-2285
       desc: Add a choice for APQStatus of VOID for query builder
 New Fields: 
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o210917a';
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

    BEGIN
        insert into Q_CHOICE (op_id, q_order, q_value, display_key) values ('330', 6, 'VD', 'VD');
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
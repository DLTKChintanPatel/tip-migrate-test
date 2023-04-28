/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 04/28/2023
   versions: WEB
      issue: TWJ-7945
       desc: Update WAREHOUSE value blank to NULL
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  
BEGIN
  filename := 'o230428b';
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
		UPDATE RI_COMM_TO_CRIT 
		SET WAREHOUSE = NULL 
		WHERE TRIM(WAREHOUSE)  = '';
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

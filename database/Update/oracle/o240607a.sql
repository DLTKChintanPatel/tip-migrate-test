/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Nahid Hossain
   date: 06/07/2024
   versions: 10.18.2
   issue: 2158573
   desc: Set G_HOST_TRANS_PK to null in G_HOST_TRANS_DISP to avoid foreign key constraint
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;  
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -00942);
	
BEGIN
  filename := 'o240607a';
  res := update_begin_step(filename, '10.18.2');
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
        EXECUTE IMMEDIATE
        'UPDATE G_HOST_TRANS_DISP SET G_HOST_TRANS_PK = NULL WHERE NOT EXISTS(
            SELECT 1 FROM G_HOST_TRANS  WHERE G_HOST_TRANS.G_HOST_TRANS_PK = G_HOST_TRANS_DISP.G_HOST_TRANS_PK   
        )';
        EXCEPTION
        WHEN table_not_exists THEN
        NULL;
        WHEN column_not_exists THEN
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
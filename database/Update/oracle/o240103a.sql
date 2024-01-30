/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 01/03/2024
   versions: 10.18
      issue: 1979893
       desc: Dropping Oracle versions 11.0, 11.5.10, 11.5.2 and 11.5.9 from G_HOST_INFO
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
	
BEGIN
  filename := 'o240103a';
  res := update_begin_step(filename, '10.18');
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
	  
	  DELETE FROM G_HOST_INFO Where MRP_TYPE = 'ORACLE' AND ( MRP_VERSION = 'V11.0' OR MRP_VERSION = 'V11.5.10' OR MRP_VERSION = 'V11.5.2' OR MRP_VERSION = 'V11.5.9' );
	  
		
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	
    end;
  End If;
END;
/
EXIT;
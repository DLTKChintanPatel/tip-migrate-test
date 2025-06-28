/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: ENOSIS
   date: 08/02/2021
   versions: 10.0.0.16
   issue: TWJ-3411
   desc:  Make MRP_VERSION of G_HOST_INFO to not nullable.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_not_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(already_not_null, -1442);
BEGIN
  filename := 'o210802a';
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
	  Execute Immediate 'UPDATE G_HOST_INFO SET MRP_VERSION = ''N/A'' WHERE MRP_VERSION IS NULL';
      BEGIN
		  Execute Immediate 'ALTER TABLE G_HOST_INFO MODIFY MRP_VERSION VARCHAR2(50 CHAR) NOT NULL';
		EXCEPTION
		  WHEN already_not_null THEN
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
EXIT;
/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
   mods by: Enosis
   date: 10/26/2023
   versions: 10.18
   issue: 1878730
   desc:  Add column 'SHOW_PRIMARY_INTERNAL_CONTRACT'  in SR_VENDOR_LETTER table.
*/



DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o231026b';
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
        BEGIN
			EXECUTE IMMEDIATE 'ALTER TABLE SR_VENDOR_LETTER ADD SHOW_PRIMARY_INTERNAL_CONTRACT VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';
			EXCEPTION
				WHEN column_exists THEN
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
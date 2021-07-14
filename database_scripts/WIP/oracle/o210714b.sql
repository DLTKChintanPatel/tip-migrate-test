/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Chintan
   date: 07/14/2021
   versions: 10.0.0.16
   issue: TWJ-5400
   desc: Add ALLOW_EDIT_PIECE_LEVEL_DATA into table G_OPERATION_EXT
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o210714b';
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
          Execute Immediate 'ALTER TABLE G_OPERATION_EXT ADD ALLOW_EDIT_PIECE_LEVEL_DATA VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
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
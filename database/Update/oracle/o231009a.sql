/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: TIP
       date: 10/09/2023
   versions: 10.17.1
      issue: DB Compare mismatch issues
       desc: 
*/
DECLARE
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  object_not_exists EXCEPTION;
  column_list_indexed EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_list_indexed, -1408);
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
BEGIN
  filename := 'o231009a';
  res := update_begin_step(filename, '10.17.1');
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
			Execute IMMEDIATE 'ALTER TABLE G_BUSINESS_UNIT_EXT MODIFY ENABLE_EMAIL_AGENT DEFAULT ''F''';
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
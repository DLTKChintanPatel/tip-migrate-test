/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 09/20/2021
   versions: 10.0.0.16
      issue: TWJ-4719
       desc: Fix the unique index for SN_EVENT;
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  object_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
BEGIN
  filename := 'o210920b';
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
          Execute Immediate 'DROP INDEX SN_EVENT001';
          Execute Immediate 'CREATE UNIQUE INDEX SN_EVENT001 ON SN_EVENT (EVENT_TYPE, BUSINESS_UNIT)';
        EXCEPTION
          WHEN object_not_exists THEN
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

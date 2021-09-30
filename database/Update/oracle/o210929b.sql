/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/29/2021
   versions: 10.0.0.16
      issue: TWJ-5828
       desc: Add column FORCE_CHANGE_DISPOSITION to the CM_TYPE and CM_TYPE_HIST
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o210929b';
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
        EXECUTE IMMEDIATE 'ALTER TABLE CM_TYPE ADD FORCE_CHANGE_DISPOSITION VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE CM_TYPE_HIST ADD FORCE_CHANGE_DISPOSITION VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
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
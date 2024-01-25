/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 09/15/2023
    versions: 
       issue: 1937410
       desc: This script will be be used to increase the ITEM_VALUE field to support up to 50 chars in G_PLAN_APPR table.
*/
DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists   EXCEPTION;
  PRAGMA   EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o230915a';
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
        Execute Immediate 'ALTER TABLE G_PLAN_APPR MODIFY ITEM_VALUE VARCHAR2(50 CHAR)';
        EXCEPTION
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
/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/15/2021
   versions: WEB
      issue: TWJ-2109
       desc: Update tables with default value before making them not null
*/

DECLARE 
  filename VARCHAR(10);
  res NUMBER;
  object_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  already_not_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(already_not_null, -1442);
  already_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(already_null, -1451);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o211215a';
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
    --      Put all SQL statements here
    -- ----------------------------------------------------------------------
    
    BEGIN
      Execute Immediate 'UPDATE CM_RECORD SET REASON_CHANGE_MTSN = 0 WHERE REASON_CHANGE_MTSN IS NULL';
    EXCEPTION
      WHEN object_not_exists THEN
        NULL;
    END;

    BEGIN
      Execute Immediate 'UPDATE CM_RECORD_HIST SET REASON_CHANGE_MTSN = 0 WHERE REASON_CHANGE_MTSN IS NULL';
    EXCEPTION
      WHEN object_not_exists THEN
        NULL;
    END;

    BEGIN
      EXECUTE IMMEDIATE 'UPDATE DATA_SEGMENT_SUP_OVERRIDE SET DATE_APPROVED = systimestamp  WHERE DATE_APPROVED IS NULL';
    EXCEPTION
      WHEN object_not_exists THEN
        NULL;
    END;
    
    BEGIN
      Execute Immediate 'UPDATE G_ITEM_MASTER_INT_CONTROL SET LIFE_LIMITED = ''F'' WHERE LIFE_LIMITED IS NULL';
    EXCEPTION
      WHEN object_not_exists THEN
        NULL;
    END;

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    update_end_step(filename);
      COMMIT;
    
    END;
  End If;  
END;
/
Exit;
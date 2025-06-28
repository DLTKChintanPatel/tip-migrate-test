/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/15/2021
   versions: WEB
      issue: TWJ-2109
       desc: Drop unnecessary Columns that exist in database but does not exist in hbm
        Update length of alternate column in several tables
        Make columns not null that are not null in database but null in hbm
        Change data type of DATE_APPROVED from Timestamp to Date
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
  filename := 'o211215b';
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
      Execute Immediate 'ALTER TABLE G_ITEM_MASTER DROP COLUMN MINIMUM_DESIGN_REVISION';
    EXCEPTION
      WHEN column_not_exists THEN
        NULL;
    END;
    
    BEGIN
      Execute Immediate 'ALTER TABLE CA_TYPE DROP COLUMN AUTO_ASSIGN_TASKPLAN_WFL';
    EXCEPTION
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
      Execute Immediate 'ALTER TABLE CA_TYPE_HIST DROP COLUMN AUTO_ASSIGN_TASKPLAN_WFL';
    EXCEPTION
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
      Execute Immediate 'ALTER TABLE IP_COMM_CRIT DROP COLUMN ALPHA_NUMERIC_TARGET';
    EXCEPTION
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
      Execute Immediate 'ALTER TABLE IP_COMM_CRIT_HIST DROP COLUMN ALPHA_NUMERIC_TARGET';
    EXCEPTION
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
      Execute Immediate 'ALTER TABLE IP_COMM_CRIT DROP COLUMN VALIDATE_ALPHANUM_VAL';
    EXCEPTION
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
      Execute Immediate 'ALTER TABLE IP_COMM_CRIT_HIST DROP COLUMN VALIDATE_ALPHANUM_VAL';
    EXCEPTION
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
      Execute Immediate 'ALTER TABLE IP_CRITERIA DROP COLUMN APPROVAL_GROUP';
    EXCEPTION
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
      Execute Immediate 'ALTER TABLE IP_CRITERIA_HIST DROP COLUMN APPROVAL_GROUP';
    EXCEPTION
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
      Execute Immediate 'ALTER TABLE CM_RECORD MODIFY ALTERNATE VARCHAR2(60 CHAR)';
    EXCEPTION
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
      Execute Immediate 'ALTER TABLE CM_RECORD MODIFY REASON_CHANGE_MTSN NOT NULL';
    EXCEPTION
      WHEN already_not_null THEN
        NULL;
    END;

    BEGIN
      Execute Immediate 'ALTER TABLE CM_RECORD_HIST MODIFY ALTERNATE VARCHAR2(60 CHAR)';
    EXCEPTION
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
      Execute Immediate 'ALTER TABLE CM_RECORD_HIST MODIFY REASON_CHANGE_MTSN NOT NULL';
    EXCEPTION
      WHEN already_not_null THEN
        NULL;
    END;

		BEGIN
      Execute Immediate 'ALTER TABLE DATA_SEGMENT_SUP_OVERRIDE MODIFY DATE_APPROVED DATE NOT NULL';
    EXCEPTION
    WHEN already_not_null THEN
        NULL;
    END;

    BEGIN
      Execute Immediate 'ALTER TABLE G_ITEM_MASTER_INT_CONTROL MODIFY LIFE_LIMITED NOT NULL';
    EXCEPTION
      WHEN already_not_null THEN
        NULL;
    END;

    BEGIN
      Execute Immediate 'ALTER TABLE G_ITEM_MASTER_INT_CONTROL MODIFY LIFE_LIMITED DEFAULT ''F''';
    EXCEPTION
      WHEN column_not_exists THEN
        NULL;
    END;

    BEGIN
      Execute Immediate 'ALTER TABLE RI_SETUP MODIFY LOCATION_ACCEPT_VALIDATE NULL';
    EXCEPTION
      WHEN already_null THEN
        NULL;
    END;

    BEGIN
      Execute Immediate 'ALTER TABLE GT_CAL_RECORD ADD HOST_ORGANIZATION VARCHAR2(10 CHAR) NULL';
    EXCEPTION
      WHEN column_exists THEN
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
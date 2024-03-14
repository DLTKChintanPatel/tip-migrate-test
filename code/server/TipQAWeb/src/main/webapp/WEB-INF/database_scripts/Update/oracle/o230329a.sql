/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: TIP
       date: 03/29/2023
   versions: 10.0.0.17
      issue: TWJ-8815
       desc: Alter DM_NOTIFICATIONS, DM_NOTIFICATIONS_HIST tables column APPROVAL_GROUP, allow it to be null. Remove APPROVAL_GROUP from the unique non clustered indexes.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  object_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  already_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(already_null, -1451);
BEGIN
  filename := 'o230329a';
  res := update_begin_step(filename, '10.0.0.17');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
      dbms_output.put_line(concat('execute ', filename));
      -- ----------------------------------------------------------------------
      --            Put all SQL statements here
      -- ----------------------------------------------------------------------
		BEGIN
          Execute Immediate 'DROP INDEX DM_NOTIFICATIONS01';
		  EXCEPTION
		  WHEN object_not_exists THEN
		  NULL;
        END;
	  
          
        BEGIN
          Execute Immediate 'ALTER TABLE DM_NOTIFICATIONS MODIFY APPROVAL_GROUP VARCHAR2(8) NULL';
        EXCEPTION
          WHEN already_null THEN
            NULL;
        END;
		
		BEGIN
          Execute Immediate 'DROP INDEX DM_NOTIFICATIONSHIST01';
		  EXCEPTION
		  WHEN object_not_exists THEN
		  NULL;
        END;
	 
          
        BEGIN
          Execute Immediate 'ALTER TABLE DM_NOTIFICATIONS_HIST MODIFY APPROVAL_GROUP VARCHAR2(8) NULL';
        EXCEPTION
          WHEN already_null THEN
            NULL;
        END;
		
		BEGIN
          Execute Immediate 'ALTER TABLE DM_NOTIFICATIONS ADD SUPPLIER_NUMBER VARCHAR2(30) NULL';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;

		BEGIN
          Execute Immediate 'ALTER TABLE DM_NOTIFICATIONS ADD SUPPLIER_SITE_CODE VARCHAR2(15) NULL';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
		
		BEGIN
          Execute Immediate 'ALTER TABLE DM_NOTIFICATIONS ADD CUSTOMER_NUMBER VARCHAR2(30) NULL';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
	
		BEGIN
          Execute Immediate 'ALTER TABLE DM_NOTIFICATIONS_HIST ADD SUPPLIER_NUMBER VARCHAR2(30) NULL';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;

		BEGIN
          Execute Immediate 'ALTER TABLE DM_NOTIFICATIONS_HIST ADD SUPPLIER_SITE_CODE VARCHAR2(15) NULL';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
		
		BEGIN
          Execute Immediate 'ALTER TABLE DM_NOTIFICATIONS_HIST ADD CUSTOMER_NUMBER VARCHAR2(30) NULL';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
		
		BEGIN
          Execute Immediate 'CREATE INDEX DM_NOTIFICATIONS01 ON DM_NOTIFICATIONS(DMSN, DOC_REV, BUSINESS_UNIT, APPROVAL_GROUP, SUPPLIER_NUMBER, CUSTOMER_NUMBER)';
		  EXCEPTION
		  WHEN object_exists THEN
		  NULL;
        END;
		
		BEGIN
          Execute Immediate 'CREATE INDEX DM_NOTIFICATIONSHIST01 ON DM_NOTIFICATIONS_HIST(DMSN, DOC_REV, BUSINESS_UNIT, REVISION, APPROVAL_GROUP, SUPPLIER_NUMBER, CUSTOMER_NUMBER)';
		  EXCEPTION
		  WHEN object_exists THEN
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
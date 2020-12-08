/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2018
    mods by: Monte Irish
       date: 7/2/2019
   versions: TIPQA Web 10.0.0.04
      issue: 35311
       desc: Add additional fields to G_TRANSACT_LOG 
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o190708f';
  res := update_begin_step(filename, '7.10.9');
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
		Execute Immediate
		'alter table G_TRANSACT_LOG add V_NUMBER varchar2(30 char)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'alter table G_TRANSACT_LOG add SITE_CODE varchar2(15 char)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'alter table G_TRANSACT_LOG add MODULE_TYPE varchar2(5 char)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'alter table G_TRANSACT_LOG add SEQUENCE_NUMBER number(10, 0)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'alter table G_TRANSACT_LOG add REVISION varchar2(10 char)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'alter table G_TRANSACT_LOG add EVENT_TYPE varchar2(20 char)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'alter table G_TRANSACT_LOG add FORM varchar2(40 char)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'alter table G_TRANSACT_LOG add FILENAME varchar2(255 char)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'alter table G_TRANSACT_LOG add YEAR_MONTH varchar2(41 char)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'alter table G_TRANSACT_LOG add AT_SN number(10, 0)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'alter table G_TRANSACT_LOG add EXPORT_LICENSE varchar2(20 char)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'alter table G_TRANSACT_LOG add EXPORT_DATE_VALID date';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'alter table G_TRANSACT_LOG add EXPORT_CLASSIFICATION_US varchar2(50 char)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'alter table G_TRANSACT_LOG add EXPORT_CLASSIFICATION_UK varchar2(60 char)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'alter table G_TRANSACT_LOG add CONNECTION_IP varchar2(45 char)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	
	  Execute Immediate
	  'ALTER TABLE G_SETUP RENAME COLUMN ENABLE_TRANSACTION_LOGGING TO ENABLE_EXTERNAL_TRANS_LOGGING';
	  
	  
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	  
    end;
  End If;	 
END;
/

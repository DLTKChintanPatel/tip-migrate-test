/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
   mods by: Enosis
   date: 10/10/2023
   versions: 10.17.1
   issue: 2019372 
   desc: fixed db mismatch and set default value
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
BEGIN
  filename := 'o231010b';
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
      --            Put all SQL statements here
      -- ----------------------------------------------------------------------

         BEGIN
         execute immediate 'ALTER TABLE STG_GT_CAL_STD_USED  MODIFY R_STATUS DEFAULT ''A''';
         EXCEPTION
         WHEN table_not_exists THEN NULL;
         WHEN column_not_exists THEN NULL;
         END;

         BEGIN        
         execute immediate 'ALTER TABLE STG_GT_CAL_STD_USED  MODIFY TRANS_TYPE DEFAULT ''A''';
         EXCEPTION
         WHEN table_not_exists THEN NULL;
         WHEN column_not_exists THEN NULL;
         END;

         BEGIN
         execute immediate 'ALTER TABLE STG_GT_CAL_RESULT  MODIFY IS_TEXT_REVISED DEFAULT ''F''';
         EXCEPTION
         WHEN table_not_exists THEN NULL;
         WHEN column_not_exists THEN NULL;
         END;

         BEGIN
         execute immediate 'ALTER TABLE STG_GT_CAL_RESULT  MODIFY R_STATUS DEFAULT ''A''';
         EXCEPTION
         WHEN table_not_exists THEN NULL;
         WHEN column_not_exists THEN NULL;
         END;
         
         BEGIN
         execute immediate 'ALTER TABLE STG_GT_CAL_RESULT  MODIFY R_STATUS DEFAULT ''A''';
         EXCEPTION
         WHEN table_not_exists THEN NULL;
         WHEN column_not_exists THEN NULL;
         END;

         BEGIN
         execute immediate 'ALTER TABLE STG_GT_CAL_RESULT  MODIFY TRANS_TYPE DEFAULT ''A''';
         EXCEPTION
         WHEN table_not_exists THEN NULL;
         WHEN column_not_exists THEN NULL;
         END;

         BEGIN
         execute immediate 'ALTER TABLE STG_ALT_ITEM  MODIFY R_STATUS  DEFAULT ''A''';
         EXCEPTION
         WHEN table_not_exists THEN NULL;
         WHEN column_not_exists THEN NULL;
         END;

         BEGIN
         execute immediate 'ALTER TABLE STG_ALT_ITEM  MODIFY TRANS_TYPE  DEFAULT ''A''';
         EXCEPTION
         WHEN table_not_exists THEN NULL;
         WHEN column_not_exists THEN NULL;
         END;

         BEGIN
         execute immediate 'ALTER TABLE STG_ALT_ITEM  MODIFY PREFERRED_PART  DEFAULT ''T''';
         EXCEPTION
         WHEN table_not_exists THEN NULL;
         WHEN column_not_exists THEN NULL;
         END;

         BEGIN
         execute immediate 'ALTER TABLE STG_ALT_ITEM  MODIFY HOST_MRP_TYPE  DEFAULT ''TIPQA''';
         EXCEPTION
         WHEN table_not_exists THEN NULL;
         WHEN column_not_exists THEN NULL;
         END;

         BEGIN
         execute immediate 'ALTER TABLE SR_RECEIVER  MODIFY R_STATUS  DEFAULT ''A''';
         EXCEPTION
         WHEN table_not_exists THEN NULL;
         WHEN column_not_exists THEN NULL;
         END;

         BEGIN
         execute immediate 'ALTER TABLE SR_LETTER_DISTRIBUTION  MODIFY LIMIT_RATING  DEFAULT ''F''';
         EXCEPTION
         WHEN table_not_exists THEN NULL;
         WHEN column_not_exists THEN NULL;
         END;

         BEGIN
         execute immediate 'ALTER TABLE SR_LETTER_DISTRIBUTION  MODIFY INCLUDE_MONTH  DEFAULT ''F''';
         EXCEPTION
         WHEN table_not_exists THEN NULL;
         WHEN column_not_exists THEN NULL;
         END;

         BEGIN
         execute immediate 'ALTER TABLE SR_LETTER_DISTRIBUTION  MODIFY USE_SUPPLIER  DEFAULT ''F''';
         EXCEPTION
         WHEN table_not_exists THEN NULL;
         WHEN column_not_exists THEN NULL;
         END;

         BEGIN
         execute immediate 'ALTER TABLE SR_LETTER_DISTRIBUTION  MODIFY AUTOMATE_DISTRIBUTION  DEFAULT ''F''';
         EXCEPTION
         WHEN table_not_exists THEN NULL;
         WHEN column_not_exists THEN NULL;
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
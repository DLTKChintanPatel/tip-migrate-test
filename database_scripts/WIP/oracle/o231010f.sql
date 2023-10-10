/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 10/10/2023
   versions: 10.17.1
      issue: 2019372
       desc: Setting default value to columns in STG_SPECIFIC_CRITERIA, AM_TYPE and STG_SN_CONFIG tables;
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
BEGIN
  filename := 'o231010f';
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
      	
	    -- TABLE: STG_SPECIFIC_CRITERIA, Setting default value to column PERCENT_QTY
        BEGIN
			Execute IMMEDIATE 'ALTER TABLE STG_SPECIFIC_CRITERIA MODIFY PERCENT_QTY DEFAULT 100 ';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
       
        -- TABLE: AM_TYPE, Setting default value to column AM_TYPE_KEY
       	BEGIN
			Execute IMMEDIATE 'ALTER TABLE AM_TYPE MODIFY AM_TYPE_KEY DEFAULT 0 ';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
       
       /* TABLE : STG_SN_CONFIG, Setting default value to columns  
            TRACE_BY_HEAT_CODE,
			TRACE_BY_TRACE_CODE,
			TRACE_BY_SERIAL_NUMBER,
			TRACE_BY_LOT_CODE,
			TRACE_BY_DATE_CODE,
			TRACE_BY_RECEIVER_NUMBER,
			TRACE_BY_SHELF_LIFE,
			TRACE_BY_UID and
			TRACE_BY_WORK_ORDER.
		*/
       BEGIN
			Execute IMMEDIATE 'ALTER TABLE STG_SN_CONFIG MODIFY TRACE_BY_HEAT_CODE DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
       
       BEGIN
			Execute IMMEDIATE 'ALTER TABLE STG_SN_CONFIG MODIFY TRACE_BY_TRACE_CODE DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
       
       BEGIN
			Execute IMMEDIATE 'ALTER TABLE STG_SN_CONFIG MODIFY TRACE_BY_SERIAL_NUMBER DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
       
       BEGIN
			Execute IMMEDIATE 'ALTER TABLE STG_SN_CONFIG MODIFY TRACE_BY_LOT_CODE DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
       
       BEGIN
			Execute IMMEDIATE 'ALTER TABLE STG_SN_CONFIG MODIFY TRACE_BY_DATE_CODE DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
       
       BEGIN
			Execute IMMEDIATE 'ALTER TABLE STG_SN_CONFIG MODIFY TRACE_BY_RECEIVER_NUMBER DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
       
       BEGIN
			Execute IMMEDIATE 'ALTER TABLE STG_SN_CONFIG MODIFY TRACE_BY_SHELF_LIFE DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
       
       BEGIN
			Execute IMMEDIATE 'ALTER TABLE STG_SN_CONFIG MODIFY TRACE_BY_UID DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
       
       BEGIN
			Execute IMMEDIATE 'ALTER TABLE STG_SN_CONFIG MODIFY TRACE_BY_WORK_ORDER DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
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
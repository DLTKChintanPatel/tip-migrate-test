/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 10/10/2023
   versions: 10.17.1
      issue: 2019372
       desc: Setting default value to Oracle database table.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
BEGIN
  filename := 'o231010e';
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
			Execute IMMEDIATE 'ALTER TABLE GT_CAL_RECORD MODIFY CAL_COMPLETE DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        BEGIN
			Execute IMMEDIATE 'ALTER TABLE GT_CAL_RECORD MODIFY CAL_TYPE DEFAULT ''C''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        BEGIN
			Execute IMMEDIATE 'ALTER TABLE GT_CAL_RECORD MODIFY PM_COMPLETE DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        BEGIN
			Execute IMMEDIATE 'ALTER TABLE RI_CRITERIA MODIFY MEASUREMENT_REQ DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        BEGIN
			Execute IMMEDIATE 'ALTER TABLE RI_CRITERIA MODIFY FIRSTARTICLE DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        BEGIN
			Execute IMMEDIATE 'ALTER TABLE RI_CRITERIA MODIFY ENGINEERING DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        BEGIN
			Execute IMMEDIATE 'ALTER TABLE RI_CRITERIA MODIFY LOT_BY_LOT DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        BEGIN
			Execute IMMEDIATE 'ALTER TABLE RI_CRITERIA MODIFY PERIODIC_INSP DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        BEGIN
			Execute IMMEDIATE 'ALTER TABLE RI_CRITERIA MODIFY PERCENT_QTY DEFAULT 100';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        BEGIN
			Execute IMMEDIATE 'ALTER TABLE RI_CRITERIA MODIFY APPLIES_TO_CERTIFY DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        BEGIN
			Execute IMMEDIATE 'ALTER TABLE RI_CRITERIA MODIFY SOURCE_INSP DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        BEGIN
			Execute IMMEDIATE 'ALTER TABLE RI_CRITERIA MODIFY R_STATUS DEFAULT ''A''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        BEGIN
			Execute IMMEDIATE 'ALTER TABLE RI_CRITERIA MODIFY ACCOUNTABILITY DEFAULT ''C''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        BEGIN
			Execute IMMEDIATE 'ALTER TABLE RI_CRITERIA MODIFY MEASUREMENT_TYPE DEFAULT ''A''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        BEGIN
			Execute IMMEDIATE 'ALTER TABLE RI_CRITERIA MODIFY TOLERANCE_TYPE DEFAULT ''D''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        BEGIN
			Execute IMMEDIATE 'ALTER TABLE RI_CRITERIA MODIFY TOOL_NUMBERS_REQUIRED DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        BEGIN
			Execute IMMEDIATE 'ALTER TABLE RI_CRITERIA MODIFY ALLOW_ATTRIBUTE_SPECS DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_CHAR_MNGMNT_BUBBLES_HIST MODIFY MAPPED_FIELD_REL_PK DEFAULT 0';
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
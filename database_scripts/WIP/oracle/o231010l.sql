/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 10/10/2023
   versions: 10.17.1
      issue: 2019372
       desc: Setting default value to columns CAL_INT_OR_EXT, CAL_STANDARD, GT_STATUS_CODE, USE_AS_TST_STATION, R_STATUS, INV_LAST_ACCOUNTED of GT_MASTER table and updating length of COMM_CODE column of AM_RESULT table.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
BEGIN
  filename := 'o231010l';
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
			Execute IMMEDIATE 'ALTER TABLE GT_MASTER MODIFY CAL_STANDARD DEFAULT ''F''';
            EXCEPTION
            WHEN table_not_exists THEN
                NULL;
            WHEN column_not_exists THEN
                NULL;
        END;

        BEGIN
			Execute IMMEDIATE 'ALTER TABLE GT_MASTER MODIFY CAL_INT_OR_EXT DEFAULT ''I''';
            EXCEPTION
            WHEN table_not_exists THEN
                NULL;
            WHEN column_not_exists THEN
                NULL;
        END;

        BEGIN
			Execute IMMEDIATE 'ALTER TABLE GT_MASTER MODIFY GT_STATUS_CODE DEFAULT ''NEW''';
            EXCEPTION
            WHEN table_not_exists THEN
                NULL;
            WHEN column_not_exists THEN
                NULL;
        END;

        BEGIN
			Execute IMMEDIATE 'ALTER TABLE GT_MASTER MODIFY USE_AS_TST_STATION DEFAULT ''F''';
            EXCEPTION
            WHEN table_not_exists THEN
                NULL;
            WHEN column_not_exists THEN
                NULL;
        END;

        BEGIN
			Execute IMMEDIATE 'ALTER TABLE GT_MASTER MODIFY R_STATUS DEFAULT ''A''';
            EXCEPTION
            WHEN table_not_exists THEN
                NULL;
            WHEN column_not_exists THEN
                NULL;
        END;

        BEGIN
			Execute IMMEDIATE 'ALTER TABLE GT_MASTER MODIFY INV_LAST_ACCOUNTED DEFAULT ''F''';
            EXCEPTION
            WHEN table_not_exists THEN
                NULL;
            WHEN column_not_exists THEN
                NULL;
        END;

        BEGIN
			Execute IMMEDIATE 'ALTER TABLE AM_RESULT ALTER COLUMN COMM_CODE VARCHAR2(81)';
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
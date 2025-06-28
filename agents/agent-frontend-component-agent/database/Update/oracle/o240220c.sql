/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 02/20/2024
   versions: 10.18
   issue: 2020073
   desc: create non-unique index on OP_TIME_LAPSE_BATCH_REL, RI_CUSTOM_DATA, RI_DATE_CODE table and modify default value of MSL_LEVEL column of TCM_INVENTORY, TCM_INVENTORY_HIST table.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  object_not_exists EXCEPTION;
  column_list_indexed EXCEPTION;
  column_not_exists EXCEPTION;
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
  PRAGMA EXCEPTION_INIT(column_list_indexed, -1408);
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);

BEGIN
  filename := 'o240220c';
  res := update_begin_step(filename, '10.18');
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

      -- OP_TIME_LAPSE_BATCH_REL
      BEGIN
          Execute IMMEDIATE 'DROP INDEX OP_TIME_LAPSE_BATCH_REL001';
      EXCEPTION
      WHEN object_not_exists THEN
        NULL;
      END;

		  BEGIN
          Execute IMMEDIATE 'CREATE INDEX OP_TIME_LAPSE_BATCH_REL001 ON OP_TIME_LAPSE_BATCH_REL (SNSN, OPERATION_TIME_LAPSE_DATA_PK)';
      EXCEPTION
      WHEN object_exists THEN
          NULL;
      WHEN column_list_indexed THEN
          NULL;
      END;


      -- RI_CUSTOM_DATA
      BEGIN
          Execute IMMEDIATE 'DROP INDEX RI_CUSTOM_DATA001';
      EXCEPTION
      WHEN object_not_exists THEN
        NULL;
      END;

      BEGIN
          Execute IMMEDIATE 'CREATE INDEX RI_CUSTOM_DATA001 ON RI_CUSTOM_DATA (BUSINESS_UNIT, RISN, ELEMENT_ID, REVISION)';
      EXCEPTION
      WHEN object_exists THEN
          NULL;
      WHEN column_list_indexed THEN
          NULL;
      END;


      -- RI_DATE_CODE
      BEGIN
          Execute IMMEDIATE 'DROP INDEX RI_DATE_CODE004';
      EXCEPTION
      WHEN object_not_exists THEN
        NULL;
      END;

      BEGIN
          Execute IMMEDIATE 'CREATE INDEX RI_DATE_CODE004 ON RI_DATE_CODE (BUSINESS_UNIT, LOT_CODE)';
      EXCEPTION
      WHEN object_exists THEN
          NULL;
      WHEN column_list_indexed THEN
          NULL;
      END;


      -- TCM_INVENTORY
      BEGIN
          Execute IMMEDIATE 'ALTER TABLE TCM_INVENTORY MODIFY MSL_LEVEL DEFAULT ''1''';
      EXCEPTION
      WHEN table_not_exists THEN
        NULL;
      WHEN column_not_exists THEN
        NULL;
      END;

      -- TCM_INVENTORY_HIST 
      BEGIN
          Execute IMMEDIATE 'ALTER TABLE TCM_INVENTORY_HIST MODIFY MSL_LEVEL DEFAULT ''1''';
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
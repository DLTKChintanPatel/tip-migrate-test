/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 02/20/2024
   versions: 10.18
   issue: 2020073
   desc:  script to fix indexes
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  object_not_exists EXCEPTION;
  column_list_indexed EXCEPTION;
  duplicate_keys_found EXCEPTION;
  table_not_exists EXCEPTION;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  PRAGMA EXCEPTION_INIT(column_list_indexed, -1408);
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
  PRAGMA EXCEPTION_INIT(duplicate_keys_found, -1452);
BEGIN
  filename := 'o240220b';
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

        -- AM_OBJ_COMMENTS
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX AM_OBJ_COMMENTS002';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
            Execute IMMEDIATE 'CREATE INDEX AM_OBJ_COMMENTS002 ON AM_OBJ_COMMENTS (BUSINESS_UNIT, R_STATUS)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;

        -- Table: DM_TYPE_EXT_HIST
        BEGIN
            Execute IMMEDIATE 'ALTER TABLE DM_TYPE_EXT_HIST MODIFY REQUIRE_COMPLETE_CM DEFAULT ''F''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

        --G_DEPARTMENTS
        Execute Immediate 'Alter Table G_DEPARTMENTS MODIFY HOST_MRP_TYPE Default NULL';

        -- OP_CRIT_REQ_TOOLS
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX OP_CRIT_REQ_TOOLS001';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
            Execute IMMEDIATE 'CREATE INDEX OP_CRIT_REQ_TOOLS001 ON OP_CRIT_REQ_TOOLS (BUSINESS_UNIT, OPERATION_CODE)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;

        -- OPERATION_TIME_LAPSE_DATA
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX OPERATION_TIME_LAPSE_DATA001';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
            Execute IMMEDIATE 'CREATE INDEX OPERATION_TIME_LAPSE_DATA001 ON OPERATION_TIME_LAPSE_DATA (G_OPERATION_PK, G_UI_ELEMENT_PK, MODULE_PK, OP_CODE_REVISION)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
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
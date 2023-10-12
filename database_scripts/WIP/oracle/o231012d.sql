/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis Solutions
       date: 10/12/2023
   versions: 10.17.1
      issue: 2019372
       desc: Setting default value to column .
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
    column_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_not_exists, -904);
    table_not_exists EXCEPTION;
    PRAGMA EXCEPTION_INIT(table_not_exists, -942);
	object_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(object_exists, -955);
	object_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
	column_list_indexed EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_list_indexed, -1408);
BEGIN
  filename := 'o231012d';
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
      Execute Immediate
        'ALTER TABLE DM_TYPE_EXT MODIFY REQUIRE_COMPLETE_CM DEFAULT ''F'' ';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
    END;
	
	BEGIN
      Execute Immediate
        'ALTER TABLE RI_PWADMIN MODIFY ALW_APPROVE_INSP DEFAULT ''F'' ';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
    END;
	
	
	
	
	BEGIN
		Execute IMMEDIATE 'DROP INDEX "AM_CUSTOM_DATA001"';
	EXCEPTION
	WHEN object_not_exists THEN
		NULL;
	END;

	BEGIN
		Execute IMMEDIATE 'CREATE UNIQUE INDEX "AM_CUSTOM_DATA001" ON "AM_CUSTOM_DATA" ("BUSINESS_UNIT", "AMSN", "ELEMENT_ID", "SCREEN_NAME", "REVISION")';
	EXCEPTION
	WHEN object_exists THEN
		NULL;
	WHEN column_list_indexed THEN
		NULL;
	END;
	
	
	
	BEGIN
		Execute IMMEDIATE 'DROP INDEX "CM_APPROVALS001"';
	EXCEPTION
	WHEN object_not_exists THEN
		NULL;
	END;

	BEGIN
		Execute IMMEDIATE 'CREATE UNIQUE INDEX "CM_APPROVALS001" ON "CM_APPROVALS" ("CM_TYPE", "GROUP_ID", "LOCATE_CODE", "BUSINESS_UNIT")';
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
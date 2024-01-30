/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis Solutions
       date: 10/11/2023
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
    column_list_indexed EXCEPTION;
    PRAGMA EXCEPTION_INIT(column_list_indexed, -1408);
BEGIN
  filename := 'o231011c';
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
        'ALTER TABLE SR_SETUP MODIFY INCLUDE_DPMO_CALC DEFAULT ''F'' ';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
    END;
	
	BEGIN
      Execute Immediate
        'ALTER TABLE SN_BOM_LOWER MODIFY TRACE_BY_SERIAL_NUMBER DEFAULT ''F'' ';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
    END;

    BEGIN
      Execute Immediate
        'ALTER TABLE SN_BOM_LOWER MODIFY TRACE_BY_LOT_CODE DEFAULT ''F'' ';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
    END;
	
	BEGIN
      Execute Immediate
        'ALTER TABLE SN_BOM_LOWER MODIFY TRACE_BY_DATE_CODE DEFAULT ''F'' ';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
    END;
	
	BEGIN
      Execute Immediate
        'ALTER TABLE SN_BOM_LOWER MODIFY TRACE_BY_RECEIVER_NUMBER DEFAULT ''F'' ';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
    END;
	
	BEGIN
      Execute Immediate
        'ALTER TABLE SN_BOM_LOWER MODIFY TRACE_BY_HEAT_CODE DEFAULT ''F'' ';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
    END;
	
	BEGIN
      Execute Immediate
        'ALTER TABLE SN_BOM_LOWER MODIFY LL_COMPONENT_RELEASE DEFAULT ''T'' ';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
    END;
	
	BEGIN
      Execute Immediate
        'ALTER TABLE SN_BOM_LOWER MODIFY TRACE_BY_UID DEFAULT ''F'' ';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
    END;
	
	BEGIN
      Execute Immediate
        'ALTER TABLE SN_BOM_LOWER MODIFY TRACE_BY_WORK_ORDER DEFAULT ''F'' ';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
    END;
	
	BEGIN
      Execute Immediate
        'ALTER TABLE SN_BOM_LOWER MODIFY TRACE_BY_SHELF_LIFE DEFAULT ''F'' ';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
    END;
	
	BEGIN
      Execute Immediate
        'ALTER TABLE SN_BOM_LOWER MODIFY TIME_CONTROLLED_ITEM DEFAULT ''F'' ';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
    END;
	
	BEGIN
      Execute Immediate
        'ALTER TABLE SN_BOM_LOWER MODIFY SOFTWARE_REQUIRED DEFAULT ''F'' ';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
    END;
	
	BEGIN
      Execute Immediate
        'ALTER TABLE SN_BOM_LOWER MODIFY ITEM_TYPE DEFAULT ''F'' ';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
    END;
	
	BEGIN
      Execute Immediate
        'ALTER TABLE SN_BOM_LOWER MODIFY SOFTWARE_TYPE DEFAULT ''F'' ';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
    END;
	
	BEGIN
		Execute Immediate 'CREATE UNIQUE INDEX STG_RECEIVER_DATES_PK ON STG_RECEIVER_DATES (STG_RECEIVER_DATES_ID)';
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
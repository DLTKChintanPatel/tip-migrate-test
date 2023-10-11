/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 10/10/2023
   versions: 10.17.1
      issue: 2019372
       desc: Add default property for missing Columns of Table G_BUSINESS_UNIT_EXT, GT_CAL_RESULT, SN_BOM_LOWER.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
  
BEGIN
  filename := 'o231010c';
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
			Execute IMMEDIATE 'ALTER TABLE G_BUSINESS_UNIT_EXT ADD DEFAULT ''UTC'' FOR TIME_ZONE_ID';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE GT_CAL_RESULT ADD DEFAULT ''F'' FOR IS_TEXT_REVISED';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;

		BEGIN
			Execute IMMEDIATE 'ALTER TABLE SN_BOM_LOWER ADD DEFAULT ''F'' FOR TRACE_BY_SERIAL_NUMBER';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE SN_BOM_LOWER ADD DEFAULT ''F'' FOR TRACE_BY_LOT_CODE';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE SN_BOM_LOWER ADD DEFAULT ''F'' FOR TRACE_BY_DATE_CODE';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE SN_BOM_LOWER ADD DEFAULT ''F'' FOR TRACE_BY_RECEIVER_NUMBER';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE SN_BOM_LOWER ADD DEFAULT ''F'' FOR TRACE_BY_HEAT_CODE';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE SN_BOM_LOWER ADD DEFAULT ''T'' FOR LL_COMPONENT_RELEASE';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE SN_BOM_LOWER ADD DEFAULT ''F'' FOR TRACE_BY_UID';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE SN_BOM_LOWER ADD DEFAULT ''F'' FOR TRACE_BY_WORK_ORDER';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE SN_BOM_LOWER ADD DEFAULT ''F'' FOR TRACE_BY_SHELF_LIFE';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE SN_BOM_LOWER ADD DEFAULT ''F'' FOR TIME_CONTROLLED_ITEM';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE SN_BOM_LOWER ADD DEFAULT ''F'' FOR SOFTWARE_REQUIRED';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE SN_BOM_LOWER ADD DEFAULT ''F'' FOR ITEM_TYPE';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE SN_BOM_LOWER ADD DEFAULT ''F'' FOR SOFTWARE_TYPE';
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
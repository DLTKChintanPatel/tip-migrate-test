/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 07/28/2020
   versions: 10.0.0.16
      issue: TWJ-2491
       desc: Add CHAR_DIMENSION_PROPERTIES field in IP_CRITERIA, RI_CRITERIA, IP_RESULT, IP_RESULT_AUDIT, RI_RESULT, RI_RESULT_AUDIT table, 
			 Add menu item in AC_MENU_WEB for Characteristic Management screen
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o210728b';
  
  res := update_begin_step(filename, '10.0.0.16');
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
          'ALTER TABLE IP_CRITERIA ADD CHAR_DIMENSION_PROPERTIES CLOB NULL';
	    EXCEPTION
	    WHEN column_exists THEN
	      NULL;
	  END;
		
		BEGIN
		  Execute Immediate
          'ALTER TABLE IP_CRITERIA_HIST ADD CHAR_DIMENSION_PROPERTIES CLOB NULL';
	    EXCEPTION
	    WHEN column_exists THEN
	      NULL;
	  END;
		
		BEGIN
		  Execute Immediate
          'ALTER TABLE RI_CRITERIA ADD CHAR_DIMENSION_PROPERTIES CLOB NULL';
	    EXCEPTION
	    WHEN column_exists THEN
	      NULL;
	  END;
		
		BEGIN
		  Execute Immediate
          'ALTER TABLE IP_RESULT ADD CHAR_DIMENSION_PROPERTIES CLOB NULL';
	    EXCEPTION
	    WHEN column_exists THEN
	      NULL;
	  END;
		
		BEGIN
		  Execute Immediate
          'ALTER TABLE IP_RESULT_AUDIT ADD CHAR_DIMENSION_PROPERTIES CLOB NULL';
	    EXCEPTION
	    WHEN column_exists THEN
	      NULL;
	  END;
		
		BEGIN
		  Execute Immediate
          'ALTER TABLE RI_RESULT ADD CHAR_DIMENSION_PROPERTIES CLOB NULL';
	    EXCEPTION
	    WHEN column_exists THEN
	      NULL;
	  END;
		
		BEGIN
		  Execute Immediate
          'ALTER TABLE RI_RESULT_AUDIT ADD CHAR_DIMENSION_PROPERTIES CLOB NULL';
	    EXCEPTION
	    WHEN column_exists THEN
	      NULL;
	  END;

    BEGIN
          INSERT INTO AC_MENU_WEB 
          (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
            VALUES 
          (1127, 'RI', 103, 2, 'F', 'frmRiCharacteristicManagement', 'CHARACTERISTIC_MANAGEMENT');
      EXCEPTION
          WHEN DUP_VAL_ON_INDEX THEN
            NULL;
    END;

    BEGIN
          INSERT INTO AC_MENU_WEB 
          (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
            VALUES 
          (1128, 'IP', 11, 4, 'F', 'frmIpCharacteristicManagement', 'CHARACTERISTIC_MANAGEMENT');
      EXCEPTION
          WHEN DUP_VAL_ON_INDEX THEN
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
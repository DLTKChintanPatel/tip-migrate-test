/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 05/19/2020
   versions: 10.0.0.12
      issue: TQ-1623
       desc: DROP ELEMENT_SPEC_INPUT_TYPE AND ELEMENT_SPEC_INPUT_VALUE COLUMN AND ADD ELEMENT_SPEC_DATA COLUMN in G_UI_RECORDS_TO_ELEMENTS AND UPDATE UNIQUE INDEX
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
  index_set_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(index_set_exist, -1408);
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  multi_column_constraint EXCEPTION;
  PRAGMA EXCEPTION_INIT(multi_column_constraint, -12991);
BEGIN
  filename := 'o200519a';
  res := update_begin_step(filename, '10.0.0.12');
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
		Execute Immediate 'DROP INDEX G_UI_RECORDS_TO_ELEMENTS001';
		EXCEPTION
          WHEN object_not_exists THEN
            NULL;
        END;
               
		BEGIN
          Execute Immediate 'ALTER TABLE G_UI_RECORDS_TO_ELEMENTS DROP COLUMN ELEMENT_SPEC_INPUT_TYPE';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
          WHEN multi_column_constraint THEN
            NULL;
        END;
		
		BEGIN
          Execute Immediate 'ALTER TABLE G_UI_RECORDS_TO_ELEMENTS DROP COLUMN ELEMENT_SPEC_INPUT_VALUE';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
          WHEN multi_column_constraint THEN
            NULL;
        END;
		
		BEGIN
	      Execute Immediate 'alter table G_UI_RECORDS_TO_ELEMENTS add ELEMENT_SPEC_DATA clob';
	    EXCEPTION
	      WHEN column_exists THEN
	        NULL;
	    END;
		
	  BEGIN
	    Execute Immediate 'CREATE UNIQUE INDEX G_UI_RECORDS_TO_ELEMENTS001 ON G_UI_RECORDS_TO_ELEMENTS (G_UI_CUSTOM_RECORDS_PK, G_UI_ELEMENTS_PK, SCREEN_NAME)';
	  EXCEPTION
	    WHEN object_exists THEN
		  NULL;
		WHEN index_set_exist THEN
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
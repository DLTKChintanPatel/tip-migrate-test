/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 05/18/2020
   versions: 10.0.0.12
      issue: TQ-1623
       desc: DROP ELEMENT_SPEC_DATA COLUMN AND ADD ELEMENT_SPEC_INPUT_TYPE AND ELEMENT_SPEC_INPUT_VALUE COLUMN in G_UI_RECORDS_TO_ELEMENTS AND UPDATE UNIQUE INDEX
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_index_exists number := 0;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  index_set_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(index_set_exist, -1408);
BEGIN
  filename := 'o200518a';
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
          Execute Immediate 'ALTER TABLE G_UI_RECORDS_TO_ELEMENTS DROP COLUMN ELEMENT_SPEC_DATA';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;

		BEGIN
	      Execute Immediate 'ALTER TABLE G_UI_RECORDS_TO_ELEMENTS ADD ELEMENT_SPEC_INPUT_TYPE varchar2(20)';
	    EXCEPTION
	      WHEN column_exists THEN
	        NULL;
	    END;
		
		BEGIN
	      Execute Immediate 'ALTER TABLE G_UI_RECORDS_TO_ELEMENTS ADD ELEMENT_SPEC_INPUT_VALUE varchar2(20)';
	    EXCEPTION
	      WHEN column_exists THEN
	        NULL;
	    END;
		
		SELECT COUNT(*) into v_index_exists FROM user_indexes WHERE index_name = 'G_UI_RECORDS_TO_ELEMENTS001';
		if (v_index_exists = 1) then
			Execute Immediate		
			'DROP INDEX G_UI_RECORDS_TO_ELEMENTS001';
		end if;
	  BEGIN
	    Execute Immediate 'CREATE UNIQUE INDEX G_UI_RECORDS_TO_ELEMENTS001 ON G_UI_RECORDS_TO_ELEMENTS (G_UI_CUSTOM_RECORDS_PK, G_UI_ELEMENTS_PK, SCREEN_NAME, ELEMENT_SPEC_INPUT_TYPE, ELEMENT_SPEC_INPUT_VALUE)';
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
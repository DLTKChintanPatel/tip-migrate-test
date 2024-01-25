/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley 
       date: 09/18/2020
   versions: 10.0.0.15
      issue: TWJ-1320
      desc: Fast Find and Query Builder 'Contained in List' not always showing list of values - Module Code
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o200918a';
  res := update_begin_step(filename, '10.0.0.15');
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
        INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY )
		VALUES (328, 1, 'O', 'Off');
    EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
    END;
    
    BEGIN
        INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY )
		VALUES (328, 2, 'A', 'Audit Module');
    EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
    END;
    
    BEGIN
        INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY )
		VALUES (328, 3, 'R', 'Receiving Inspection');
    EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
    END;
    
    BEGIN
        INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY )
		VALUES (328, 4, 'P','PO/PO Line');
    EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
    END;
	
	  BEGIN
        INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('dmModuleCode', null);
    EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
    END;
	
	  BEGIN
        INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED ) VALUES (328, 'TEXT_CONTAINED_IN_LIST', 'dmModuleCode', 'col in (snip)', 'choicemulti', 'T');
    EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
    END;
	
	  BEGIN
        UPDATE Q_FIELD SET Q_OP_GROUP_NAME = 'dmModuleCode' WHERE ID = 411;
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

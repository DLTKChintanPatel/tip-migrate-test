/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 08/13/2020
   versions: 10.0.0.14
      issue: TWJ-554
       desc: Update CA and NC memo text search fields in QueryBuilder/QuickFind
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
BEGIN
  filename := 'o200813g';
  res := update_begin_step(filename, '10.0.0.14');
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
	  
  	UPDATE Q_FIELD SET Q_OP_GROUP_NAME = 'fulltext' WHERE ID = 902;

    UPDATE Q_FIELD SET Q_OP_GROUP_NAME = 'fulltext' WHERE ID = 903;
	  
	  BEGIN
        INSERT INTO Q_OPERATION (ID, DISPLAY_KEY, Q_OP_GROUP_NAME, TEMPLATE, VALUE_TYPE, VALUE_ALLOWED) VALUES (57, 'TEXT_WHICH_CONTAINS', 'fulltext', 'col like ''%snip%''', 'text', 'T');
	  EXCEPTION
		WHEN DUP_VAL_ON_INDEX THEN
		  NULL;
	  END;
	  
	  BEGIN
        INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('fulltext', NULL);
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
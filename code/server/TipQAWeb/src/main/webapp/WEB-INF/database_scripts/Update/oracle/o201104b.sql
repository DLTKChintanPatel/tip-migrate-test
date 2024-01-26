/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 11/04/2020
   versions: 10.0.0.15
      issue: TWJ-1755
       desc: TIPWEB GT Module - Tool Serial Number or Manufacturer are not among the basic Query drop down menu.
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o201104b';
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
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER , GROUPING_KEY , Q_OP_GROUP_NAME )
		VALUES ('GT_PR', 549, 27, 'GT_PROCESS_GROUP', 'text');
      EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
          NULL;
      END;
      
      BEGIN
        INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER , GROUPING_KEY , Q_OP_GROUP_NAME )
		VALUES ('GT_PR', 550, 28, 'GT_PROCESS_GROUP', 'text');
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
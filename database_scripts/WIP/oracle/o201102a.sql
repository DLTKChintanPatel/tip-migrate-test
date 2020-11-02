/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 11/02/2020
   versions: 10.0.0.15
      issue: TWJ-1702
       desc: SRR Eng Rev - RI Process -> Inspection process approval completion prior to overall inspection completion.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o201102a';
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

	INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
	VALUES (956, 'APPROVED_BY', 'RI_INFO_GROUP', 'text', 'RI_RECORD.APPROVED_BY', 'F');

	INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER , GROUPING_KEY , Q_OP_GROUP_NAME )
	VALUES ('RI', 956, 11, 'RI_INFO_GROUP', 'text');

	INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
	VALUES (957, 'DATE_APPROVED', 'RI_INFO_GROUP', 'date', 'RI_RECORD.DATE_APPROVED', 'F');

	INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER , GROUPING_KEY , Q_OP_GROUP_NAME )
	VALUES ('RI', 957, 73, 'RI_INFO_GROUP', 'date');

          -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;

    end;
  End If;
END;
/

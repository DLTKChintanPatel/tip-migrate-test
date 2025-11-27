/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 10/10/2025
   versions: 10.19.7
      issue: 2482330
       desc: Update Q_FIELD TABLE FOR NEXT_OPERATION.
*/

DECLARE
	filename VARCHAR(10);
	res NUMBER;
	cnt NUMBER;
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o251030a';
  res := update_begin_step(filename, '10.19.7');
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

		-- Check if the record exists
		SELECT COUNT(1) INTO cnt FROM Q_FIELD WHERE ID = 1442;

		-- Insert if it doesn't exist
		IF cnt < 1 THEN
		  Execute Immediate
		  'INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD)
		   VALUES (1442, ''NEXT_OPERATION'', ''SFE_TI_GROUP'', ''text'', ''SN_TRANS_HIST.NEXT_OPERATION'')';
		END IF;

		-- Update Q_TYPE_FIELDS
		Execute Immediate
		'UPDATE Q_TYPE_FIELDS SET Q_FIELD_ID=1442 WHERE Q_TYPE=''SFE_WO'' AND Q_FIELD_ID = 198';

		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
	  update_end_step(filename);
      COMMIT;

    END;
  End If;
END;
/
Exit;
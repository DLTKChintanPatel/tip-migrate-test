/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 08/27/2020
   versions: 10.0.0.14
      issue: TWJ-1641
       desc: Fixed STG_GT_CAL_RECORD trigger
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  trigger_does_not_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(trigger_does_not_exist, -4080);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o200827a';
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

		BEGIN
		  EXECUTE IMMEDIATE
			'DROP TRIGGER STG_GT_CAL_RECORD_TRG';
		  EXCEPTION 
			WHEN trigger_does_not_exist THEN
				NULL;
		END;

		BEGIN

			EXECUTE IMMEDIATE
			'CREATE OR REPLACE TRIGGER STG_GT_CAL_RECORD_TRG BEFORE INSERT ON STG_GT_CAL_RECORD FOR EACH ROW
				WHEN ((NEW.STG_GT_CAL_RECORD_ID IS NULL) OR (NEW.STG_GT_CAL_RECORD_ID < 1))
				BEGIN
						:NEW.STG_GT_CAL_RECORD_ID := STG_GT_CAL_RECORD_SEQ.NEXTVAL;
				END;';
		EXCEPTION
			WHEN editionable_error THEN NULL;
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
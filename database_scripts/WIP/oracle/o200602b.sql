/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 05/19/2020
   versions: 10.0.0.12
      issue: TQ-1623
       desc: Update ELEMENT_SPEC_INPUT_TYPE and ELEMENT_SPEC_INPUT_VALUE to be N/A
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o200602b';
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
		
		Execute Immediate
			'update G_UI_RECORDS_TO_ELEMENTS set ELEMENT_SPEC_INPUT_TYPE = ''N/A'' where ELEMENT_SPEC_INPUT_TYPE IS NULL';
			
		Execute Immediate
			'update G_UI_RECORDS_TO_ELEMENTS set ELEMENT_SPEC_INPUT_VALUE = ''N/A'' where ELEMENT_SPEC_INPUT_VALUE IS NULL';
			
			
		-- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;
	  
    end;
  End If;	 
END;
/
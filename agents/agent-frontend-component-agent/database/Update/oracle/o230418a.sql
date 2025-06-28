/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
   mods by: Enosis
   date: 04/18/2023
   versions: 10.0.0.17
   issue: TWJ-8818
   desc: Add columns ATTACHMENT_GRP and COMMENTS_MTSN in IM_MATERIAL_ALLOCATION table
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o230418a';
  res := update_begin_step(filename, '10.0.0.17');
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
			Execute Immediate 'ALTER TABLE IM_MATERIAL_ALLOCATION ADD COMMENTS_MTSN NUMBER(10, 0)';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;

		  BEGIN
			Execute Immediate 'ALTER TABLE IM_MATERIAL_ALLOCATION ADD ATTACHMENT_GRP NUMBER(10, 0)';
		  EXCEPTION
		    WHEN column_exists THEN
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

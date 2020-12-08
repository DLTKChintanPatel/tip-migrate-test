/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/26/2019
   versions: 10.0.0.08
      issue: 
       desc: Add Revised by and Date Revised columns into Factory code, defect location, design authority and fracas identifier tables
 New Fields: REVISED_BY, DATE_REVISED
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o191126c';
  res := update_begin_step(filename, '10.0.0.08');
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
		  Execute Immediate
		  'ALTER TABLE G_DESIGN_AUTHORITY ADD REVISED_BY VARCHAR2(8 char) NULL';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
		BEGIN
		  Execute Immediate
		  'ALTER TABLE G_DESIGN_AUTHORITY ADD DATE_REVISED DATE NULL';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
		
		BEGIN
		  Execute Immediate
		  'ALTER TABLE G_FACTORY_CODE ADD REVISED_BY VARCHAR2(8 char) NULL';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
		BEGIN
		  Execute Immediate
		  'ALTER TABLE G_FACTORY_CODE ADD DATE_REVISED DATE NULL';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;

		BEGIN
		  Execute Immediate
		  'ALTER TABLE G_FRACAS_IDENTIFIER ADD REVISED_BY VARCHAR2(8 char) NULL';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
		BEGIN
		  Execute Immediate
		  'ALTER TABLE G_FRACAS_IDENTIFIER ADD DATE_REVISED DATE NULL';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
		
		BEGIN
		  Execute Immediate
		  'ALTER TABLE G_DEFECT_LOCATION ADD REVISED_BY VARCHAR2(8 char) NULL';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
		BEGIN
		  Execute Immediate
		  'ALTER TABLE G_DEFECT_LOCATION ADD DATE_REVISED DATE NULL';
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

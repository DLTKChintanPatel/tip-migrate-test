/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/26/2019
   versions: 10.0.0.08
      issue: TQ-1532
       desc: Add Revised by and Date Revised columns for G_INSP_SKILL_CLASS, TM_SURVEY_FREQ, TM_TRAINING_METHOD, TM_ROOM_SETUP and TM_TRAINING_TYPE table
 New Fields: REVISED_BY, DATE_REVISED
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o191126d';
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
		  'ALTER TABLE G_INSP_SKILL_CLASS ADD REVISED_BY VARCHAR2(8 char) NULL';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
		BEGIN
		  Execute Immediate
		  'ALTER TABLE G_INSP_SKILL_CLASS ADD DATE_REVISED DATE NULL';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
		
		BEGIN
		  Execute Immediate
		  'ALTER TABLE TM_SURVEY_FREQ ADD REVISED_BY VARCHAR2(8 char) NULL';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
		BEGIN
		  Execute Immediate
		  'ALTER TABLE TM_SURVEY_FREQ ADD DATE_REVISED DATE NULL';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
		
		BEGIN
		  Execute Immediate
		  'ALTER TABLE TM_TRAINING_METHOD ADD REVISED_BY VARCHAR2(8 char) NULL';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
		BEGIN
		  Execute Immediate
		  'ALTER TABLE TM_TRAINING_METHOD ADD DATE_REVISED DATE NULL';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
		
		BEGIN
		  Execute Immediate
		  'ALTER TABLE TM_ROOM_SETUP ADD REVISED_BY VARCHAR2(8 char) NULL';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
		BEGIN
		  Execute Immediate
		  'ALTER TABLE TM_ROOM_SETUP ADD DATE_REVISED DATE NULL';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
		
		BEGIN
		  Execute Immediate
		  'ALTER TABLE TM_TRAINING_TYPE ADD REVISED_BY VARCHAR2(8 char) NULL';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
		BEGIN
		  Execute Immediate
		  'ALTER TABLE TM_TRAINING_TYPE ADD DATE_REVISED DATE NULL';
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

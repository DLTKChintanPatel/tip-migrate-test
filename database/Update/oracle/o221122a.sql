/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 11/22/2022
   versions: 10.0.0.17
   issue: TWJ-8507
   desc: Add column ALLOW_SUPERVISOR_OVERRIDE field in G_INSP_SKILL_LEVEL and G_INSP_SKILL_LEVEL_AUDIT tables
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  
BEGIN
  filename := 'o221122a';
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
		Execute Immediate
		'ALTER TABLE G_INSP_SKILL_LEVEL ADD ALLOW_SUPERVISOR_OVERRIDE VARCHAR2(1 CHAR) DEFAULT(''T'') NOT NULL';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	   BEGIN
		Execute Immediate
		'ALTER TABLE G_INSP_SKILL_LEVEL_AUDIT ADD ALLOW_SUPERVISOR_OVERRIDE VARCHAR2(1 CHAR) DEFAULT(''T'') NOT NULL';  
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
/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 05/28/2020
   versions: 10.0.0.12
      issue: TQ-2426
       desc: Increse the size of SKILL LEVEL column in G_INSP_SKILL_LEVEL and G_INSP_SKILL_LEVEL_AUDIT table. 
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o200528a';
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

    Execute Immediate 'UPDATE G_INSP_SKILL_LEVEL SET SKILL_LEVEL = SUBSTR(SKILL_LEVEL, 1, 10)';
		BEGIN
		Execute Immediate 'DROP INDEX GINSPSKILLLEVEL001';
		EXCEPTION
          WHEN object_not_exists THEN
            NULL;
        END;
               
		BEGIN
        Execute Immediate 'ALTER TABLE G_INSP_SKILL_LEVEL MODIFY SKILL_LEVEL VARCHAR2(10 CHAR) NOT NULL';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;
		
	  BEGIN
	    Execute Immediate 'CREATE UNIQUE INDEX GINSPSKILLLEVEL001 ON G_INSP_SKILL_LEVEL (SKILL_LEVEL, BUSINESS_UNIT, REVISION)';
      EXCEPTION
        WHEN object_exists THEN
        NULL;
      END;

    

    Execute Immediate 'UPDATE G_INSP_SKILL_LEVEL_AUDIT SET SKILL_LEVEL = SUBSTR(SKILL_LEVEL, 1, 10)';
    BEGIN
		Execute Immediate 'DROP INDEX GINSPSKILLLEVEL_AUDIT01';
		EXCEPTION
          WHEN object_not_exists THEN
            NULL;
        END;

    BEGIN
		Execute Immediate 'DROP INDEX GINSPSKILLLEVEL_AUDIT02';
		EXCEPTION
          WHEN object_not_exists THEN
            NULL;
        END;
               
		BEGIN
        Execute Immediate 'ALTER TABLE G_INSP_SKILL_LEVEL_AUDIT MODIFY SKILL_LEVEL VARCHAR2(10 CHAR) NOT NULL';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;
		
	  BEGIN
	    Execute Immediate 'CREATE UNIQUE INDEX GINSPSKILLLEVEL_AUDIT01 ON G_INSP_SKILL_LEVEL_AUDIT (SKILL_LEVEL, BUSINESS_UNIT, REVISION)';
      EXCEPTION
        WHEN object_exists THEN
        NULL;
      END;

    BEGIN
	    Execute Immediate 'CREATE INDEX GINSPSKILLLEVEL_AUDIT02 ON G_INSP_SKILL_LEVEL_AUDIT (SKILL_LEVEL, BUSINESS_UNIT)';
      EXCEPTION
        WHEN object_exists THEN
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
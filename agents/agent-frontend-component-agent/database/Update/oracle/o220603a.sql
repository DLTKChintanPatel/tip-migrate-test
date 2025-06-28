/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 06/03/2022
   versions: WEB
      issue: TWJ-8052
       desc: Create Index G_SKILL_LEVEL_OVERRIDE001 and G_SKILL_LEVEL_OVERRIDE002
*/
DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o220603a';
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
		'CREATE INDEX G_SKILL_LEVEL_OVERRIDE001 ON G_SKILL_LEVEL_OVERRIDE (BUSINESS_UNIT, MOD_LINK_PK, MOD_LINK_FROM, OVERRIDDEN_FOR)';
	    EXCEPTION
		WHEN object_exists THEN
			NULL;
		END;

        BEGIN
        Execute Immediate
            'CREATE INDEX G_SKILL_LEVEL_OVERRIDE002 ON G_SKILL_LEVEL_OVERRIDE (DATE_APPROVED)';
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

Exit;

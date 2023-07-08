/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 07/06/2023
   versions: 10.0.0.17
      issue: TWJ-10011
       desc: Remove Project Agent from DELTEK
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  AgentPk NUMBER(9,0);
  CURSOR agent_pk_cursor is SELECT AGENT_PK FROM G_AGENTS WHERE AGENT_TYPE = 'Project' AND SERVICE_TYPE = 'DELTEK' AND INTERFACE_TYPE = 'DELTEKTOQA';
BEGIN
  filename := 'o230706a';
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
	  
		OPEN agent_pk_cursor;
		LOOP
			FETCH agent_pk_cursor INTO AgentPk;
			EXIT WHEN agent_pk_cursor%notfound; 
			BEGIN

				DELETE FROM G_AGENT_STATUS WHERE AGENT_PK = AgentPk;
				DELETE FROM G_AGENTS WHERE AGENT_PK = AgentPk;
			END;
		END LOOP;
		CLOSE agent_pk_cursor;

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;
	  
    end;
  End If;	 
END;
/
/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 01/24/2022
   versions: 10.0.0.16
      issue: TWJ-7180
       desc: Remove agent type 'Manufacturing' for all business unit, service type 'DELTEK', interface type 'QATODELTEK'
*/

DECLARE 
  res NUMBER;
  filename varchar(10);
  BusinessUnit varchar2(3 char);
  AgentPk NUMBER(9,0);
  AgentOptionPk NUMBER(10,0);
  ServiceTye VARCHAR2(25 CHAR) := 'DELTEK';
  InterfaceType VARCHAR2(25 CHAR) := 'QATODELTEK';
  AgentType VARCHAR2(25 CHAR) := 'Manufacturing';
  NO_DATA_FOUND EXCEPTION;
  PRAGMA EXCEPTION_INIT(NO_DATA_FOUND, 100);
  CURSOR business_unit_cursor is 
    SELECT DISTINCT BUSINESS_UNIT FROM G_BUSINESS_UNIT;

BEGIN
filename := 'o220124a';
  res := update_begin_step(filename, '10.0.0.16');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', AgentType));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
		OPEN business_unit_cursor; 
		LOOP 
			FETCH business_unit_cursor into BusinessUnit;
			EXIT WHEN business_unit_cursor%notfound;
		
			DECLARE agent_exists number := 0;
			BEGIN
				SELECT COUNT(*) INTO agent_exists FROM G_AGENTS WHERE BUSINESS_UNIT = BusinessUnit AND SERVICE_TYPE = ServiceTye AND AGENT_TYPE = AgentType AND INTERFACE_TYPE = InterfaceType;
			   
				IF (agent_exists > 0) THEN						
					--Get Agent
					BEGIN
						SELECT AGENT_PK INTO AgentPk FROM G_AGENTS WHERE BUSINESS_UNIT = BusinessUnit AND SERVICE_TYPE = ServiceTye AND AGENT_TYPE = AgentType AND INTERFACE_TYPE = InterfaceType;
						EXCEPTION
							WHEN NO_DATA_FOUND THEN
								AgentPk := NULL;
					END;
					--Get Agent Option from Agent Status
					BEGIN
						SELECT AGENT_OPTIONS_PK INTO AgentOptionPk FROM G_AGENT_STATUS WHERE AGENT_PK = AgentPk;
						EXCEPTION
							WHEN NO_DATA_FOUND THEN
								AgentOptionPk := NULL;
					END;
				
					--Delete Agent Status, Agent Option, Agent
					DELETE FROM G_AGENT_STATUS WHERE AGENT_PK = AgentPk;
					DELETE FROM G_AGENT_OPTIONS WHERE AGENT_OPTIONS_PK = AgentOptionPk;
					DELETE FROM G_AGENTS WHERE AGENT_PK = AgentPk;
				END IF;
			END;
		END LOOP; 
		CLOSE business_unit_cursor;
	  
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	  END;
	END IF;
END;
/

EXIT;

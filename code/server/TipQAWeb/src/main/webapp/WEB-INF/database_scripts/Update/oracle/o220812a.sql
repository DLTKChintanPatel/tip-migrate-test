/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: mwi
       date: 08/12/2022
   versions: 10.0.0.17
      issue: TWJ-8184
       desc: Remove agent type 'Project' for all business unit, service type 'DELTEK', interface type 'QATODELTEK' if a 'Contract' agent exists
*/

DECLARE 
  res NUMBER;
  filename varchar(10);
  BusinessUnit varchar2(3 char);
  AgentPk NUMBER(10,0);
  AgentOptionPk NUMBER(10,0);
  ServiceType VARCHAR2(25 CHAR) := 'DELTEK';
  InterfaceType VARCHAR2(25 CHAR) := 'QATODELTEK';
  OldAgentType VARCHAR2(25 CHAR) := 'Project';
  NewAgentType VARCHAR2(25 CHAR) := 'Contract';
  CURSOR business_unit_cursor is 
    SELECT DISTINCT BUSINESS_UNIT FROM G_BUSINESS_UNIT;

BEGIN
filename := 'o220812a';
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
		OPEN business_unit_cursor; 
		LOOP 
			FETCH business_unit_cursor into BusinessUnit;
			EXIT WHEN business_unit_cursor%notfound;
		
			DECLARE agent_exists number := 0;
			BEGIN
				SELECT COUNT(*) INTO agent_exists FROM G_AGENTS WHERE BUSINESS_UNIT = BusinessUnit AND SERVICE_TYPE = ServiceType AND AGENT_TYPE = OldAgentType AND INTERFACE_TYPE = InterfaceType AND EXISTS (SELECT 1 FROM G_AGENTS WHERE BUSINESS_UNIT = BusinessUnit AND SERVICE_TYPE = ServiceType AND AGENT_TYPE = NewAgentType AND INTERFACE_TYPE = InterfaceType);
			   
				IF (agent_exists > 0) THEN						
					--Get Agent
					SELECT AGENT_PK INTO AgentPk FROM G_AGENTS WHERE BUSINESS_UNIT = BusinessUnit AND SERVICE_TYPE = ServiceType AND AGENT_TYPE = OldAgentType AND INTERFACE_TYPE = InterfaceType; 
					--Get Agent Option from Agent Status
					SELECT AGENT_OPTIONS_PK INTO AgentOptionPk FROM G_AGENT_STATUS WHERE AGENT_PK = AgentPk;
				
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

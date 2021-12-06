/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/03/2020
   versions: 
      issue: 
       desc: Add SN Assign outbound agent of DELTEK ERP for all existing business unit
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  BusinessUnit varchar2(3 char);
  AgentPk NUMBER(9,0);
  AgentOptionPk NUMBER(10,0);
  AgentServersPk NUMBER(10,0);
  InterfaceOptionsPk NUMBER(10,0);
   
  CURSOR business_unit_cursor is 
    SELECT DISTINCT BUSINESS_UNIT FROM G_BUSINESS_UNIT;
BEGIN
  filename := 'o200311b';
  res := update_begin_step(filename, '10.0.0.11');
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
			SELECT COUNT(*) INTO agent_exists FROM G_AGENTS WHERE BUSINESS_UNIT = BusinessUnit AND SERVICE_TYPE = 'DELTEK' AND AGENT_TYPE = 'SNAssignOut';      	
			 IF (agent_exists = 0) THEN
				INSERT INTO G_AGENTS (BUSINESS_UNIT, SERVICE_TYPE, INTERFACE_TYPE, AGENT_TYPE) VALUES (BusinessUnit, 'DELTEK', 'QATODELTEK', 'SNAssignOut');
				  
				INSERT INTO G_AGENT_OPTIONS (AGENT_OPTIONS, REVISED_BY, DATE_REVISED) VALUES('{"TInterfaceAgentOptions.Data":{"OverwriteSettings":[],"ScheduleInterval":"","ScheduleType":"","LogFileSize":1,"AdminLoginId":"","ErrorLoggingName":""}}', 'system', sysdate);
				
		        SELECT AGENT_PK INTO AgentPk FROM G_AGENTS WHERE BUSINESS_UNIT = BusinessUnit AND SERVICE_TYPE = 'DELTEK' AND AGENT_TYPE = 'SNAssignOut'; 
				
				SELECT MAX(AGENT_OPTIONS_PK) INTO AgentOptionPk FROM G_AGENT_OPTIONS;
				
				SELECT AGENT_SERVERS_PK INTO AgentServersPk FROM G_AGENT_STATUS_V WHERE SERVICE_TYPE = 'DELTEK' AND BUSINESS_UNIT = BusinessUnit AND INTERFACE_TYPE = 'QATODELTEK' AND AGENT_TYPE = 'ASLOut';
		
				IF AgentServersPk IS NULL THEN
					SELECT MAX(AGENT_SERVERS_PK) INTO AgentServersPk FROM G_AGENT_SERVERS;
				END IF;
				
				SELECT INTERFACE_OPTIONS_PK INTO InterfaceOptionsPk FROM G_AGENT_STATUS_V WHERE SERVICE_TYPE = 'DELTEK' AND BUSINESS_UNIT = BusinessUnit AND INTERFACE_TYPE = 'QATODELTEK' AND AGENT_TYPE = 'ASLOut';
				
				INSERT INTO G_AGENT_STATUS (AGENT_SERVERS_PK, AGENT_PK, AGENT_STATUS, INTERFACE_OPTIONS_PK, AGENT_OPTIONS_PK) VALUES (AgentServersPk, AgentPk, 'Stopped', InterfaceOptionsPk, AgentOptionPk);

			END IF;
		EXCEPTION
		WHEN no_data_found THEN
		  NULL;
		END;
	   END LOOP; 
	   CLOSE business_unit_cursor;

       -- ----------------------------------------------------------------------
	   -- This EXECUTE MUST be here to prevent this batch from running again
	   -- ----------------------------------------------------------------------
	   update_end_step(filename);
	   commit;	   
	  
	 END;
  End If;	 
END;
/	 
Exit;

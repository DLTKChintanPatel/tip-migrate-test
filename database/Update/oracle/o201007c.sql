/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 10/07/2020
   versions: 10.0.0.15
      issue: TWJ-1876
       desc: Add SRLETTERDIST agent data for CRONS service
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  BusinessUnit varchar2(3 char);
  AgentPk NUMBER(9,0);
  AgentOptionPk NUMBER(10,0);
  AgentServersPk NUMBER(10,0);
  InterfaceOptionsPk NUMBER(10,0);
  ServiceTye VARCHAR2(25 CHAR) := 'CRONS';
  InterfaceType VARCHAR2(25 CHAR) := 'CRONS';
  AgentOption CLOB := '{"TSRLetterDistOptions.Data":{"ScheduleInterval":"","ScheduleType":"","LogFileSize":1,"AdminLoginId":"","ErrorLoggingName":"","NoOfDaysToPurgeLog":"","NoOfDaysToPurgeSuccRec":"","EnableAutomateEmail":""}}';
  AgentType VARCHAR2(25 CHAR);
  CURSOR business_unit_cursor is 
    SELECT DISTINCT BUSINESS_UNIT FROM G_BUSINESS_UNIT;
	
  type AgentNameArray IS VARRAY(17) of VARCHAR2(25 char);
  ARRAY AgentNameArray := AgentNameArray('SRLETTERDIST');
  
  
BEGIN
  filename := 'o201007c';
  res := update_begin_step(filename, '10.0.0.15');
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
		
		FOR i in 1..ARRAY.count 
		LOOP
			AgentType := ARRAY(i);
			
			DECLARE agent_exists number := 0;
			BEGIN
			   SELECT COUNT(*) INTO agent_exists FROM G_AGENTS WHERE BUSINESS_UNIT = BusinessUnit AND SERVICE_TYPE = ServiceTye AND AGENT_TYPE = AgentType AND INTERFACE_TYPE = InterfaceType;
			IF (agent_exists = 0) THEN
		
			  INSERT INTO G_AGENTS (BUSINESS_UNIT, SERVICE_TYPE, INTERFACE_TYPE, AGENT_TYPE) VALUES (BusinessUnit, ServiceTye, InterfaceType, AgentType);
					
			  INSERT INTO G_AGENT_OPTIONS (AGENT_OPTIONS, REVISED_BY, DATE_REVISED) VALUES(AgentOption, 'system', sysdate);
					
			  SELECT AGENT_PK INTO AgentPk FROM G_AGENTS WHERE BUSINESS_UNIT = BusinessUnit AND SERVICE_TYPE = ServiceTye AND AGENT_TYPE = AgentType AND INTERFACE_TYPE = InterfaceType; 
			
			  SELECT  MAX(AGENT_OPTIONS_PK) INTO AgentOptionPk FROM G_AGENT_OPTIONS ;
				
			  --AGENT SERVER	
			  SELECT MAX(AGENT_SERVERS_PK) INTO AgentServersPk FROM G_AGENT_STATUS_V WHERE SERVICE_TYPE = ServiceTye AND BUSINESS_UNIT = BusinessUnit AND INTERFACE_TYPE = InterfaceType ;
			  
			  IF AgentServersPk IS NULL THEN
				SELECT MAX(AGENT_SERVERS_PK) INTO AgentServersPk FROM G_AGENT_SERVERS;
			  END IF;
				
			  INSERT INTO G_AGENT_STATUS (AGENT_SERVERS_PK, AGENT_PK, AGENT_STATUS, INTERFACE_OPTIONS_PK, AGENT_OPTIONS_PK) VALUES (AgentServersPk, AgentPk, 'Stopped', InterfaceOptionsPk, AgentOptionPk);

			END IF;
			END;
		 END LOOP;	
	   END LOOP; 
	   CLOSE business_unit_cursor; 
        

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
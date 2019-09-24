/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 23/09/2019
   versions: 
      issue: 
       desc: Add Material transaction outbound agent of Oracle ERP for all existing business unit
*/
DECLARE 
   BusinessUnit varchar2(3 char);
   AgentPk NUMBER(9,0);
   AgentOptionPk NUMBER(10,0);
   AgentServersPk NUMBER(10,0);
   InterfaceOptionsPk NUMBER(10,0);
   
   CURSOR business_unit_cursor is 
      SELECT DISTINCT BUSINESS_UNIT FROM G_BUSINESS_UNIT; 
BEGIN 
   OPEN business_unit_cursor; 
   LOOP 
   FETCH business_unit_cursor into BusinessUnit; 
      EXIT WHEN business_unit_cursor%notfound;    
	DECLARE agent_exists number := 0;
	BEGIN
       SELECT COUNT(*) INTO agent_exists FROM G_AGENTS WHERE BUSINESS_UNIT = BusinessUnit AND SERVICE_TYPE = 'ORACLE' AND AGENT_TYPE = 'MaterialTransactions';      	
  IF (agent_exists = 0) 
    THEN
     
	      INSERT INTO G_AGENTS (BUSINESS_UNIT, SERVICE_TYPE, INTERFACE_TYPE, AGENT_TYPE)
			VALUES (BusinessUnit, 'ORACLE', 'QATOORACLE', 'MaterialTransactions');
			
	     INSERT INTO G_AGENT_OPTIONS (AGENT_OPTIONS, REVISED_BY, DATE_REVISED)
			VALUES('{"TInterfaceAgentOptions.Data":{"OverwriteSettings":[],"ScheduleInterval":"","ScheduleType":"","LogFileSize":1,"AdminLoginId":"","ErrorLoggingName":""}}', 'system', sysdate);
			
		 SELECT AGENT_PK INTO AgentPk FROM G_AGENTS WHERE BUSINESS_UNIT = BusinessUnit AND SERVICE_TYPE = 'ORACLE' AND AGENT_TYPE = 'MaterialTransactions'; 
	
		 SELECT  MAX(AGENT_OPTIONS_PK) INTO AgentOptionPk FROM G_AGENT_OPTIONS ;
	
		 SELECT AGENT_SERVERS_PK INTO AgentServersPk FROM G_AGENT_STATUS_V WHERE SERVICE_TYPE = 'ORACLE' AND BUSINESS_UNIT = BusinessUnit AND INTERFACE_TYPE = 'QATOORACLE' AND AGENT_TYPE = 'ASLOut';
	  
		 SELECT INTERFACE_OPTIONS_PK INTO InterfaceOptionsPk FROM G_AGENT_STATUS_V WHERE SERVICE_TYPE = 'ORACLE' AND BUSINESS_UNIT = BusinessUnit AND INTERFACE_TYPE = 'QATOORACLE' AND AGENT_TYPE = 'ASLOut';
		
	       INSERT INTO G_AGENT_STATUS (AGENT_SERVERS_PK, AGENT_PK, AGENT_STATUS, INTERFACE_OPTIONS_PK, AGENT_OPTIONS_PK) 
		   VALUES (AgentServersPk, AgentPk, 'Stopped', InterfaceOptionsPk, AgentOptionPk);

	 END IF;
	 Insert Into SQL_UPDATE values ('o190923a', '10.0.0.06', SYSDATE, SYSDATE);
    END;
   END LOOP; 
   CLOSE business_unit_cursor; 
END;

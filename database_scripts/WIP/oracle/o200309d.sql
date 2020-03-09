/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/03/2020
   versions: 
      issue: 
       desc: Add SN Assign outbound agent of DELTEK ERP for all existing business unit
*/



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

  OPEN business_unit_cursor; 
  LOOP 
   FETCH business_unit_cursor into BusinessUnit; 
	  EXIT WHEN business_unit_cursor%notfound;    
	DECLARE agent_exists number := 0;
	BEGIN
	   SELECT COUNT(*) INTO agent_exists FROM G_AGENTS WHERE BUSINESS_UNIT = BusinessUnit AND SERVICE_TYPE = 'DELTEK' AND AGENT_TYPE = 'SNAssignOut';      	
   		 IF (agent_exists = 0) THEN
	  		INSERT INTO G_AGENTS (BUSINESS_UNIT, SERVICE_TYPE, INTERFACE_TYPE, AGENT_TYPE) VALUES (BusinessUnit, 'DELTEK', 'QATODELTEK', 'SNAssignOut');
	
	  		SELECT AGENT_PK INTO AgentPk FROM G_AGENTS WHERE BUSINESS_UNIT = BusinessUnit AND SERVICE_TYPE = 'DELTEK' AND AGENT_TYPE = 'SNAssignOut'; 
	
	  
	  		INSERT INTO G_AGENT_OPTIONS (AGENT_OPTIONS, REVISED_BY, DATE_REVISED) VALUES('{"TInterfaceAgentOptions.Data":{"OverwriteSettings":[],"ScheduleInterval":"","ScheduleType":"","LogFileSize":1,"AdminLoginId":"","ErrorLoggingName":""}}', 'system', sysdate);
			
	
		    SELECT  MAX(AGENT_OPTIONS_PK) INTO AgentOptionPk FROM G_AGENT_OPTIONS ;
	
	  		SELECT MAX(AGENT_SERVERS_PK) INTO AgentServersPk FROM G_AGENT_STATUS_V WHERE  INTERFACE_TYPE = 'QATODELTEK';
	  		IF (AgentServersPk IS NULL ) THEN
	  			SELECT MAX(AGENT_SERVERS_PK) INTO AgentServersPk FROM  G_AGENT_SERVERS;
	  				IF(AgentServersPk IS NULL) THEN
	  					RAISE_APPLICATION_ERROR(-20001,'No Agent Server found');
	  				END IF;
	  		END IF;
	  
	  
	  		SELECT MAX(INTERFACE_OPTIONS_PK) INTO InterfaceOptionsPk FROM G_AGENT_STATUS_V WHERE  INTERFACE_TYPE = 'QATODELTEK';
	  		if(InterfaceOptionsPk IS NULL  ) THEN
	  			INSERT INTO G_AGENT_OPTIONS (AGENT_OPTIONS, REVISED_BY, DATE_REVISED)    
							VALUES('{"TQAToDeltekOptions.Data":{"WebServiceURL":"","WSTokenUsername":"","WSTokenPassword":"","DeltekSystem":"","OrderPmtDispCode":"","DefaultPIDForAutoRI":"","HostProfileName":"","CompanyID":"","OverwriteSettings":[],"ScheduleInterval":"","ScheduleType":"","LogFileSize":1,"AdminLoginId":"","ErrorLoggingName":""}}', 'system',sysdate);
							
				SELECT  MAX(AGENT_OPTIONS_PK) INTO InterfaceOptionsPk FROM G_AGENT_OPTIONS ;				
	  		END IF;
	  
	  		INSERT INTO G_AGENT_STATUS (AGENT_SERVERS_PK, AGENT_PK, AGENT_STATUS, INTERFACE_OPTIONS_PK, AGENT_OPTIONS_PK) VALUES (AgentServersPk, AgentPk, 'Stopped', InterfaceOptionsPk, AgentOptionPk);
	 END IF;
	END;
   END LOOP; 
   CLOSE business_unit_cursor; 
  
 END;
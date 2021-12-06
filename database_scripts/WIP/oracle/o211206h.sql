/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/06/2020
   versions: 10.0.0.16
      issue: TWJ-6386
       desc: Add Inventory inbound agent for DELTEK ERP
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  BusinessUnit varchar2(3 char);
  AgentPk NUMBER(9,0);
  AgentOptionPk NUMBER(10,0);
  AgentServersPk NUMBER(10,0);
  InterfaceOptionsPk NUMBER(10,0);
  ServiceTye VARCHAR2(25 CHAR) := 'DELTEK';
  InterfaceType VARCHAR2(25 CHAR) := 'DELTEKTOQA';
  AgentOption CLOB := '{"TInterfaceAgentOptions.Data":{"OverwriteSettings":[],"ScheduleInterval":"","ScheduleType":"","LogFileSize":1,"AdminLoginId":"","ErrorLoggingName":""}}';
  InterfaceOption CLOB := '{"TDeltekToQAOptions.Data":{"AllowOrgIdFilteringWorkCenter":true,"StartDate":"","RevisionControl":false,"UnitOfMeasureControl":false,"SiteCodeUFR":"","SubstitutePartNumber":"","POLineTypes":"","ActivateWorkOrderSNAssign":false,"ActivateWOCustomer":false,"ActivateWORouting":false,"ActivateWOBOM":false,"ActivateWorkOrderPickList":false,"Organizations":[],"NLCharsForOrgFilter":0,"Warehouses":[],"ActivateLoginCP":false,"ActivateCPADMIN":false,"ActivateSecurityGroup":false,"LoginIDLength":0,"HostProfileName":"","CompanyID":"","OverwriteSettings":[],"ScheduleInterval":"","ScheduleType":"","LogFileSize":1,"AdminLoginId":"","ErrorLoggingName":""}}';
  AgentType VARCHAR2(25 CHAR);
  CURSOR business_unit_cursor is 
    SELECT DISTINCT BUSINESS_UNIT FROM G_BUSINESS_UNIT;
	
  type AgentNameArray IS VARRAY(1) of VARCHAR2(25 char);
  ARRAY AgentNameArray := AgentNameArray('Inventory');
  
  
BEGIN
  filename := 'o211206h';
  res := update_begin_step(filename, '10.0.0.16');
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
			
              --AGENT OPTIONS			
			  INSERT INTO G_AGENT_OPTIONS (AGENT_OPTIONS, REVISED_BY, DATE_REVISED) VALUES(AgentOption, 'system', sysdate);
					
			  SELECT AGENT_PK INTO AgentPk FROM G_AGENTS WHERE BUSINESS_UNIT = BusinessUnit AND SERVICE_TYPE = ServiceTye AND AGENT_TYPE = AgentType AND INTERFACE_TYPE = InterfaceType; 
			
			  SELECT  MAX(AGENT_OPTIONS_PK) INTO AgentOptionPk FROM G_AGENT_OPTIONS ;
				
			  --AGENT SERVER	
			  SELECT MAX(AGENT_SERVERS_PK) INTO AgentServersPk FROM G_AGENT_STATUS_V WHERE SERVICE_TYPE = ServiceTye AND BUSINESS_UNIT = BusinessUnit AND INTERFACE_TYPE = InterfaceType ;
			  
			  IF AgentServersPk IS NULL THEN
				SELECT MAX(AGENT_SERVERS_PK) INTO AgentServersPk FROM G_AGENT_SERVERS;
			  END IF;
			  
			  --INTERFACE OPTION
			  SELECT MAX(INTERFACE_OPTIONS_PK) INTO InterfaceOptionsPk FROM G_AGENT_STATUS_V WHERE SERVICE_TYPE = ServiceTye AND BUSINESS_UNIT = BusinessUnit AND INTERFACE_TYPE = InterfaceType;
			  
			  IF InterfaceOptionsPk IS NULL THEN
				INSERT INTO G_AGENT_OPTIONS (AGENT_OPTIONS, REVISED_BY, DATE_REVISED) VALUES(InterfaceOption, 'system', sysdate);
				SELECT  MAX(AGENT_OPTIONS_PK) INTO InterfaceOptionsPk FROM G_AGENT_OPTIONS ;	
			  END IF;
			  
				
			  INSERT INTO G_AGENT_STATUS (AGENT_SERVERS_PK, AGENT_PK, AGENT_STATUS, INTERFACE_OPTIONS_PK, AGENT_OPTIONS_PK) VALUES (AgentServersPk, AgentPk, 'Stopped', InterfaceOptionsPk, AgentOptionPk);

			END IF;
			END;
		 END LOOp;	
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
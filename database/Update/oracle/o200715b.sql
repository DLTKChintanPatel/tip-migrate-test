/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/15/2020
   versions: 10.0.0.14
      issue: TWJ-530
       desc: Add POClause inbound agents for ORACLE, DELTEK, TIPQA ERP for all existing business unit
*/

set serveroutput on;
DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o200715b';
  res := update_begin_step(filename, '10.0.0.14');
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
		DECLARE 
		res NUMBER;
		BusinessUnit varchar2(3 char);
		AgentPk NUMBER(9,0);
		AgentOptionPk NUMBER(10,0);
		AgentServersPk NUMBER(10,0);
		InterfaceOptionsPk NUMBER(10,0);
		ServiceTye VARCHAR2(25 CHAR);
		InterfaceType VARCHAR2(25 CHAR);
		AgentOption CLOB := '{"TInterfaceAgentOptions.Data":{"OverwriteSettings":[],"ScheduleInterval":"","ScheduleType":"","LogFileSize":1,"AdminLoginId":"","ErrorLoggingName":""}}';
		InterfaceOption CLOB;
		AgentType VARCHAR2(25 CHAR) := 'POClause';
		
		TYPE interfaceInfo IS RECORD(
			SERVICE_TYPE VARCHAR2(25 CHAR),
			INTERFACE_TYPE VARCHAR2(25 CHAR),
			INTERFACE_OPTION CLOB
		);
		
		TYPE interfaceTable IS VARRAY(3) OF interfaceInfo;
		       
		INTERFACE_TABLE interfaceTable := interfaceTable();
		
		CURSOR business_unit_cursor is 
		SELECT DISTINCT BUSINESS_UNIT FROM G_BUSINESS_UNIT;
		BEGIN
		
			BEGIN
			    INTERFACE_TABLE.EXTEND;
			    INTERFACE_TABLE(INTERFACE_TABLE.LAST).SERVICE_TYPE := 'ORACLE';
			    INTERFACE_TABLE(INTERFACE_TABLE.LAST).INTERFACE_TYPE  := 'ORACLETOQA';
			   	INTERFACE_TABLE(INTERFACE_TABLE.LAST).INTERFACE_OPTION := '{"TOracleToQAOptions.Data":{"Project":"","ParentBU":"","StartDate":"","ProjTblName":"","CustSitePhoneType":"","CustSiteFaxType":"","CustSiteContactPhoneType":"","CustSiteContactFaxType":"","PrefixReceiver":false,"AttachmentCategories":"","AttachmentTitleFilter":"","SubstitutePartNumber":"","RepairTypes":"","RepairOrderStartDate":"","ExplodeBOM":false,"SNAssignFrom":0,"SNAssignTransTypeList":[],"ActivateWorkOrderPickList":false,"ActivateWOBOM":false,"ActivateWORouting":false,"ActivateAttachments":false,"AttachmentUsageType":"","AttachmentOrganization":"","ActivateReceiverDistributions":false,"ActivateRISerials":false,"ActivateReceiverInternal":false,"EmbeddedSNAssign":false,"ActivateWOCustomer":false,"MasterItemOrganization":"","HostProfileName":"","CommCode":"","OrganizationID":"","CombineReceivers":false,"OverwriteSettings":[],"ScheduleInterval":"","ScheduleType":"","LogFileSize":1,"AdminLoginId":"","ErrorLoggingName":""}}';
			    
			    INTERFACE_TABLE.EXTEND;
			    INTERFACE_TABLE(INTERFACE_TABLE.LAST).SERVICE_TYPE := 'DELTEK';
			    INTERFACE_TABLE(INTERFACE_TABLE.LAST).INTERFACE_TYPE  := 'DELTEKTOQA';
			   	INTERFACE_TABLE(INTERFACE_TABLE.LAST).INTERFACE_OPTION := '{"TDeltekToQAOptions.Data":{"StartDate":"","RevisionControl":false,"UnitOfMeasureControl":false,"SiteCodeUFR":"","SubstitutePartNumber":"","POLineTypes":"","ActivateWorkOrderPickList":false,"Organizations":[],"NLCharsForOrgFilter":0,"Warehouses":[],"ActivateLoginCP":false,"ActivateCPADMIN":false,"ActivateSecurityGroup":false,"LoginIDLength":0,"HostProfileName":"","CompanyID":"","OverwriteSettings":[],"ScheduleInterval":"","ScheduleType":"","LogFileSize":1,"AdminLoginId":"","ErrorLoggingName":""}}'; 
			   
			    INTERFACE_TABLE.EXTEND;
			    INTERFACE_TABLE(INTERFACE_TABLE.LAST).SERVICE_TYPE := 'TIPQA';
			    INTERFACE_TABLE(INTERFACE_TABLE.LAST).INTERFACE_TYPE  := 'HOSTTOQA';
			   	INTERFACE_TABLE(INTERFACE_TABLE.LAST).INTERFACE_OPTION := '{"THostToQAOptions.Data":{"CreateMatchingOperation":false,"ActivateWorkOrderSNAssign":false,"NoOfDaysToPurge":0,"ActivateWOPickList":false,"ActivateWOBOM":false,"ActivateWORouting":false,"OverwriteSettings":[],"ScheduleInterval":"","ScheduleType":"","LogFileSize":1,"AdminLoginId":"","ErrorLoggingName":""}}';
			END;
			
			OPEN business_unit_cursor; 
			LOOP 
			FETCH business_unit_cursor into BusinessUnit; 
			EXIT WHEN business_unit_cursor%notfound;
				FOR idx IN INTERFACE_TABLE.FIRST..INTERFACE_TABLE.LAST LOOP
					ServiceTye := INTERFACE_TABLE(idx).SERVICE_TYPE;
					InterfaceType := INTERFACE_TABLE(idx).INTERFACE_TYPE;
					InterfaceOption := INTERFACE_TABLE(idx).INTERFACE_OPTION;
					DECLARE agent_exists number := 0;
				    BEGIN
				        SELECT COUNT(*) INTO agent_exists FROM G_AGENTS WHERE BUSINESS_UNIT = BusinessUnit AND SERVICE_TYPE = ServiceTye AND AGENT_TYPE = AgentType;      	
				        IF (agent_exists = 0) THEN
				
					        INSERT INTO G_AGENTS (BUSINESS_UNIT, SERVICE_TYPE, INTERFACE_TYPE, AGENT_TYPE) VALUES (BusinessUnit, ServiceTye, InterfaceType, AgentType);
					
					        INSERT INTO G_AGENT_OPTIONS (AGENT_OPTIONS, REVISED_BY, DATE_REVISED) VALUES(AgentOption, 'system', sysdate);
					
					        SELECT AGENT_PK INTO AgentPk FROM G_AGENTS WHERE BUSINESS_UNIT = BusinessUnit AND SERVICE_TYPE = ServiceTye AND AGENT_TYPE = AgentType; 
					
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
			    END LOOP;
			END LOOP; 
		CLOSE business_unit_cursor; 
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
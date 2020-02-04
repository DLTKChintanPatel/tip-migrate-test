/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 23/09/2019
   versions: 
      issue: 
       desc: Add Material transaction outbound agent of Oracle ERP for all existing business unit
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  BusinessUnit varchar2(3 char);
  AgentPk NUMBER(9,0);
  AgentOptionPk NUMBER(10,0);
  AgentServersPk NUMBER(10,0);
  InterfaceOptionsPk NUMBER(10,0);
  v_table_count number := 0;
  v_agent_data_count number := 0;
  v_table_not_exists EXCEPTION;
  pragma exception_init(v_table_not_exists, -00942);
   
  CURSOR business_unit_cursor is 
    SELECT DISTINCT BUSINESS_UNIT FROM G_BUSINESS_UNIT;
BEGIN
  filename := 'o190923a';
  res := update_begin_step(filename, '10.0.0.06');
  if res = 0 then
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
		   SELECT COUNT(*) INTO agent_exists FROM G_AGENTS WHERE BUSINESS_UNIT = BusinessUnit AND SERVICE_TYPE = 'ORACLE' AND AGENT_TYPE = 'MaterialTransactions'; 
          		   
		  IF (agent_exists = 0) THEN
		     INSERT INTO G_AGENTS (BUSINESS_UNIT, SERVICE_TYPE, INTERFACE_TYPE, AGENT_TYPE) VALUES (BusinessUnit, 'ORACLE', 'QATOORACLE', 'MaterialTransactions');
		  END IF;
		
		  INSERT INTO G_AGENT_OPTIONS (AGENT_OPTIONS, REVISED_BY, DATE_REVISED) VALUES('{"TInterfaceAgentOptions.Data":{"OverwriteSettings":[],"ScheduleInterval":"","ScheduleType":"","LogFileSize":1,"AdminLoginId":"","ErrorLoggingName":""}}', 'system', sysdate);
				
		  
		  BEGIN
			  SELECT count(*) into v_table_count FROM G_AGENT_STATUS_V WHERE SERVICE_TYPE = 'ORACLE' AND BUSINESS_UNIT = BusinessUnit AND INTERFACE_TYPE = 'QATOORACLE' AND AGENT_TYPE = 'ASLOut';
				
			  if (v_table_count > 0) then 	
			      SELECT AGENT_PK INTO AgentPk FROM G_AGENTS WHERE BUSINESS_UNIT = BusinessUnit AND SERVICE_TYPE = 'ORACLE' AND AGENT_TYPE = 'MaterialTransactions';
		
		          SELECT  MAX(AGENT_OPTIONS_PK) INTO AgentOptionPk FROM G_AGENT_OPTIONS ;
		  
				  SELECT AGENT_SERVERS_PK INTO AgentServersPk FROM G_AGENT_STATUS_V WHERE SERVICE_TYPE = 'ORACLE' AND BUSINESS_UNIT = BusinessUnit AND INTERFACE_TYPE = 'QATOORACLE' AND AGENT_TYPE = 'ASLOut';
				  
				  SELECT INTERFACE_OPTIONS_PK INTO InterfaceOptionsPk FROM G_AGENT_STATUS_V WHERE SERVICE_TYPE = 'ORACLE' AND BUSINESS_UNIT = BusinessUnit AND INTERFACE_TYPE = 'QATOORACLE' AND AGENT_TYPE = 'ASLOut';
					
				  SELECT count(*) into v_agent_data_count FROM G_AGENT_STATUS WHERE AGENT_PK = AgentPk ;
				  
				  if (v_agent_data_count = 0) then 
					INSERT INTO G_AGENT_STATUS (AGENT_SERVERS_PK, AGENT_PK, AGENT_STATUS, INTERFACE_OPTIONS_PK, AGENT_OPTIONS_PK) VALUES (AgentServersPk, AgentPk, 'Stopped', InterfaceOptionsPk, AgentOptionPk);
				  end if;
			  end if;
		  exception
			  WHEN v_table_not_exists THEN
			  NULL;
		  END;
		  
		END;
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
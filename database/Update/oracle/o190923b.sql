/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 23/09/2019
   versions: 
      issue: 
       desc: Add Operation outbound agent of Oracle ERP for all existing business unit
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  BusinessUnit varchar2(3 char);
  AgentPk NUMBER(9,0);
  AgentOptionPk NUMBER(10,0);
  InterfaceOptionsPk NUMBER(10,0);
   
  CURSOR business_unit_cursor is 
    SELECT DISTINCT BUSINESS_UNIT FROM G_BUSINESS_UNIT;
BEGIN
  filename := 'o190923b';
  res := update_begin_step(filename, '10.0.0.06');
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
		   SELECT COUNT(*) INTO agent_exists FROM G_AGENTS WHERE BUSINESS_UNIT = BusinessUnit AND SERVICE_TYPE = 'ORACLE' AND AGENT_TYPE = 'Operation';      	
	    IF (agent_exists = 0) THEN
		 
		  INSERT INTO G_AGENTS (BUSINESS_UNIT, SERVICE_TYPE, INTERFACE_TYPE, AGENT_TYPE) VALUES (BusinessUnit, 'ORACLE', 'QATOORACLE', 'Operation');
				
		  INSERT INTO G_AGENT_OPTIONS (AGENT_OPTIONS, REVISED_BY, DATE_REVISED) VALUES('{"TInterfaceAgentOptions.Data":{"OverwriteSettings":[],"ScheduleInterval":"","ScheduleType":"","LogFileSize":1,"AdminLoginId":"","ErrorLoggingName":""}}', 'system', sysdate);
				
		  SELECT AGENT_PK INTO AgentPk FROM G_AGENTS WHERE BUSINESS_UNIT = BusinessUnit AND SERVICE_TYPE = 'ORACLE' AND AGENT_TYPE = 'Operation'; 
		
		  SELECT  MAX(AGENT_OPTIONS_PK) INTO AgentOptionPk FROM G_AGENT_OPTIONS ;

		  -- Bug 2690104: legacy DBs may not have an ASLOut row in G_AGENT_STATUS_V for this BU.
		  -- Trap NO_DATA_FOUND so the cursor loop continues to the next BU instead of aborting.
		  BEGIN
		    SELECT INTERFACE_OPTIONS_PK INTO InterfaceOptionsPk FROM G_AGENT_STATUS_V WHERE SERVICE_TYPE = 'ORACLE' AND BUSINESS_UNIT = BusinessUnit AND INTERFACE_TYPE = 'QATOORACLE' AND AGENT_TYPE = 'ASLOut';

		    INSERT INTO G_AGENT_STATUS (AGENT_PK, AGENT_STATUS, INTERFACE_OPTIONS_PK, AGENT_OPTIONS_PK) VALUES (AgentPk, 'Stopped', InterfaceOptionsPk, AgentOptionPk);
		  EXCEPTION
		    WHEN NO_DATA_FOUND THEN
		      dbms_output.put_line('Skipped G_AGENT_STATUS row for BU ' || BusinessUnit || ': no ASLOut interface options found in G_AGENT_STATUS_V');
		  END;

		 END IF;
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
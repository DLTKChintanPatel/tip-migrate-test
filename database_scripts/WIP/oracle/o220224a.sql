/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 02/24/2022
   versions: 10.0.0.17
      issue: TWJ-7591
       desc: Added SAP inbound agents option for all existing business unit
*/


DECLARE 
  res NUMBER;
  filename varchar(10);
  BusinessUnit varchar2(3 char);
  AgentOptionPk NUMBER(10,0);
  ServiceType VARCHAR2(25 CHAR) := 'SAP';
  InterfaceType VARCHAR2(25 CHAR) := 'SAPTOQA';
  AgentOption CLOB := '{"TInterfaceAgentOptions.Data":{"OverwriteSettings":[],"ScheduleInterval":"","ScheduleType":"","LogFileSize":1,"AdminLoginId":"","ErrorLoggingName":""}}';
  CURSOR business_unit_cursor is 
    SELECT DISTINCT BUSINESS_UNIT FROM G_BUSINESS_UNIT;
	

BEGIN
filename := 'o220224a';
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
		
			BEGIN
			   
			  INSERT INTO G_AGENT_OPTIONS (AGENT_OPTIONS, REVISED_BY, DATE_REVISED) VALUES(AgentOption, 'system', sysdate);
			
			  SELECT  MAX(AGENT_OPTIONS_PK) INTO AgentOptionPk FROM G_AGENT_OPTIONS ;
			
			  UPDATE G_AGENT_STATUS SET INTERFACE_OPTIONS_PK = AgentOptionPk where
       				AGENT_PK IN( Select AGENT_PK from G_AGENTS where SERVICE_TYPE = ServiceType and  BUSINESS_UNIT = BusinessUnit and INTERFACE_TYPE = InterfaceType);
			  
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


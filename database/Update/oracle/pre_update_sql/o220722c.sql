/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 07/22/2022
   versions: WEB
      issue: TWJ-7999
       desc: Removing AGENT_SERVER Column.
 New Fields: 
*/
DECLARE
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o220722c';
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

	  BEGIN
		Execute Immediate 'alter table G_AGENT_STATUS drop column AGENT_SERVERS_PK';
	  EXCEPTION
	    WHEN column_not_exists THEN
		  NULL;
	  END;
	 
	  EXECUTE IMMEDIATE
	  'DROP VIEW G_AGENT_STATUS_V';
	  
	  BEGIN 
	  EXECUTE IMMEDIATE
		'CREATE OR REPLACE FORCE NONEDITIONABLE VIEW G_AGENT_STATUS_V (AGENT_STATUS_PK, AGENT_PK, BUSINESS_UNIT, SERVICE_TYPE, INTERFACE_TYPE, AGENT_TYPE, AGENT_STATUS, NEXT_START_TIME, LAST_RUN_TIME, INTERFACE_OPTIONS_PK, INTERFACE_OPTIONS, AGENT_OPTIONS_PK, AGENT_OPTIONS, REVISED_BY, DATE_REVISED) AS 
		select GAS.AGENT_STATUS_PK, GAS.AGENT_PK, GA.BUSINESS_UNIT, GA.SERVICE_TYPE, GA.INTERFACE_TYPE, GA.AGENT_TYPE, GAS.AGENT_STATUS, GAS.NEXT_START_TIME, GAS.LAST_RUN_TIME, GAS.INTERFACE_OPTIONS_PK, GA2.AGENT_OPTIONS as INTERFACE_OPTIONS, GAS.AGENT_OPTIONS_PK, GAO.AGENT_OPTIONS, GAO.REVISED_BY, GAO.DATE_REVISED from G_AGENT_STATUS GAS left outer join G_AGENT_OPTIONS GAO on GAO.AGENT_OPTIONS_PK = GAS.AGENT_OPTIONS_PK 
		left outer join G_AGENT_OPTIONS GA2 on GA2.AGENT_OPTIONS_PK = GAS.INTERFACE_OPTIONS_PK left outer join G_AGENTS GA on GA.AGENT_PK = GAS.AGENT_PK';
	  EXCEPTION
	    WHEN editionable_error THEN NULL;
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

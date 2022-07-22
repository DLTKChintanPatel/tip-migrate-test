/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 07/22/2022
   versions: 10.0.0.17
      issue: TWJ-7999
       desc: Update Agent Server Properly for all available business units.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  BusinessUnit varchar2(3 char);
  AgentServer VARCHAR2(64 char);
  CURSOR business_unit_cursor is 
    SELECT DISTINCT BUSINESS_UNIT FROM G_BUSINESS_UNIT;
  
BEGIN
  filename := 'o220722b';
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

				select 
		          ( select AGENT_SERVER  from G_AGENT_STATUS_V where BUSINESS_UNIT = BusinessUnit and AGENT_STATUS = 'Active' AND ROWNUM = 1 ) into  AgentServer
		      from dual;
				
			  IF AgentServer IS NULL THEN
			  	select 
			          ( select AGENT_SERVER from G_AGENT_STATUS_V where BUSINESS_UNIT = BusinessUnit AND ROWNUM = 1 ) into  AgentServer
			      from dual;
			  END IF;
			  
			  IF AgentServer IS NULL THEN
			  select 
			          (SELECT AGENT_SERVER FROM G_AGENT_SERVERS WHERE AGENT_SERVERS_PK = (SELECT MIN(AGENT_SERVERS_PK) FROM G_AGENT_SERVERS)) into  AgentServer
			      from dual;
			  END IF;
			 
			  IF AgentServer IS NOT NULL THEN
				UPDATE G_BUSINESS_UNIT_EXT SET AGENT_SERVER = AgentServer
				WHERE AGENT_SERVER IS NULL AND BUSINESS_UNIT = BusinessUnit;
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
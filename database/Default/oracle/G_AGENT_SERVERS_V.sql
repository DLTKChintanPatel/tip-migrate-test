set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  table_not_exists EXCEPTION;
  pragma exception_init(table_not_exists, -942);
BEGIN
	BEGIN
	   Execute Immediate 
		  'CREATE OR REPLACE VIEW G_AGENT_SERVERS_V
(SERVICE_TYPE,AGENT_SERVERS_PK,AGENT_SERVER,LAST_ACTIVE_TIME)
AS
select GASS.SERVICE_TYPE, GASS.AGENT_SERVERS_PK, GAS.AGENT_SERVER, GASS.LAST_ACTIVE_TIME from G_AGENT_SERVICE_TO_SERVER GASS left outer join G_AGENT_SERVERS GAS on GASS.AGENT_SERVERS_PK = GAS.AGENT_SERVERS_PK'; 
    exception
	    WHEN table_not_exists THEN
		   NULL;
	END;
    commit;	 
END;
/
Exit;

SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('G_AGENT_SERVERS');
end;
/
ALTER TABLE G_AGENT_SERVERS DISABLE ALL TRIGGERS;

Insert into G_AGENT_SERVERS (AGENT_SERVERS_PK,AGENT_SERVER) values (1,'MWI-PRECISION');
ALTER TABLE G_AGENT_SERVERS ENABLE ALL TRIGGERS;
Commit;
Exit;
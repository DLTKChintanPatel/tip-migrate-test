SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('G_AGENT_SERVERS');
end;
/

Insert into G_AGENT_SERVERS (AGENT_SERVER) values ('MWI-PRECISION');
Commit;
Exit;

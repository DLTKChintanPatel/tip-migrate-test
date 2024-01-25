SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('CH_TYPE_RPT_TYPE_REL');
end;
/

INSERT INTO CH_TYPE_RPT_TYPE_REL (CH_TYPE,CH_RPT_TYPE,BUSINESS_UNIT) VALUES ('CC','DEFAULT','PRD');
Commit;
Exit;

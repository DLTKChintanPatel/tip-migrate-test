SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('CH_TYPE_RPT_TYPE_REL');
end;
/

Insert into CH_TYPE_RPT_TYPE_REL (CH_TYPE,CH_RPT_TYPE,BUSINESS_UNIT,CH_TYPE_RPT_TYPE_REL_PK) values ('CC','DEFAULT','PRD',1);
Commit;
Exit;

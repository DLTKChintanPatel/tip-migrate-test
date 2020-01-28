SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('CA_TYPE_RPT_TYPE_REL');
end;
/

Insert into CA_TYPE_RPT_TYPE_REL (CA_TYPE,CA_RPT_TYPE,BUSINESS_UNIT,CA_TYPE_RPT_TYPE_REL_PK) values ('SC','SUPPLIER','PRD',1);
Insert into CA_TYPE_RPT_TYPE_REL (CA_TYPE,CA_RPT_TYPE,BUSINESS_UNIT,CA_TYPE_RPT_TYPE_REL_PK) values ('IC','DEFAULT','PRD',2);
Commit;
Exit;

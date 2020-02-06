SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('CA_TYPE_RPT_TYPE_REL');
end;
/

INSERT INTO CA_TYPE_RPT_TYPE_REL (CA_TYPE,CA_RPT_TYPE,BUSINESS_UNIT) VALUES ('SC','SUPPLIER','PRD');
INSERT INTO CA_TYPE_RPT_TYPE_REL (CA_TYPE,CA_RPT_TYPE,BUSINESS_UNIT) VALUES ('IC','DEFAULT','PRD');
Commit;
Exit;

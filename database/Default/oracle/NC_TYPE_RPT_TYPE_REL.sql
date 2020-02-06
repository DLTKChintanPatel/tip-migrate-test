SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('NC_TYPE_RPT_TYPE_REL');
end;
/

INSERT INTO NC_TYPE_RPT_TYPE_REL (NC_TYPE,NC_RPT_TYPE,BUSINESS_UNIT,WHO_MODIFIED,DATE_MODIFIED) VALUES ('RI','SUPPLIER','PRD',null,null);
Commit;
Exit;

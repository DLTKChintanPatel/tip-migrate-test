SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('G_SEC_TO_APPR_GRP');
end;
/
INSERT INTO G_SEC_TO_APPR_GRP (SECURITY_GROUP,APPROVAL_GROUP,BUSINESS_UNIT,WHO_MODIFIED,DATE_MODIFIED) VALUES ('SUPERUSER','QENG','PRD',null,null);
Commit;
Exit;

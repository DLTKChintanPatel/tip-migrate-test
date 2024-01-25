SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('DM_TYPE_TO_APROVALS');
end;
/
INSERT INTO DM_TYPE_TO_APROVALS (DM_TYPE_CODE,APPROVAL_GROUP,ASMNT_ORDER,APPROVALS,NOTIFICATION,BUSINESS_UNIT) VALUES ('QMS-TEMPLATE','QENG',null,'T','T','PRD');
Commit;
Exit;

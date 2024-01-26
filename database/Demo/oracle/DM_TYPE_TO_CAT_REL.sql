SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('DM_TYPE_TO_CAT_REL');
end;
/
INSERT INTO DM_TYPE_TO_CAT_REL (DM_TYPE_CODE,DM_CATEGORY,BUSINESS_UNIT) VALUES ('QMS-TEMPLATE','DEMO-TEMPLATES','PRD');
Commit;
Exit;

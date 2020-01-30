SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('SR_P_CODE_STATUS');
end;
/

INSERT INTO SR_P_CODE_STATUS (STATUS_CODE,STATUS_DESC,BUSINESS_UNIT,R_STATUS,REVISED_BY,DATE_REVISED) VALUES ('APPR','Approved Process for ASL','PRD','A',null,null);
INSERT INTO SR_P_CODE_STATUS (STATUS_CODE,STATUS_DESC,BUSINESS_UNIT,R_STATUS,REVISED_BY,DATE_REVISED) VALUES ('UNAPP','Unapproved for ASL','PRD','A',null,null);
Commit;
Exit;

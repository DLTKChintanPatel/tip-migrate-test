SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('GT_COMM_CODE');
end;
/
INSERT INTO GT_COMM_CODE (COMM_REF_NUM,COMM_DESC,BUSINESS_UNIT,APPLIES_TO_CALIBRATION,APPLIES_TO_PM,R_STATUS) VALUES ('DEMO-PROCEDURE1','Demonstration Procedure - PM','PRD','F','T','A');
INSERT INTO GT_COMM_CODE (COMM_REF_NUM,COMM_DESC,BUSINESS_UNIT,APPLIES_TO_CALIBRATION,APPLIES_TO_PM,R_STATUS) VALUES ('DEMO-PROCEDURE2','Demonstration Procedure- Calibration','PRD','T','F','A');
Commit;
Exit;

SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('TM_PERSONNEL_BUM');
end;
/

INSERT INTO TM_PERSONNEL_BUM (PISN,BUSINESS_UNIT,ALLOW_BU_ACCESS,SUPERVISOR,DEPT_NUM,JOB_CODE,LOCATION_CODE,WORK_SHIFT,REVISION,WHO_MODIFIED,DATE_MODIFIED,INSTRUCTOR,INSTRUCTOR_TYPE,SUPPLIER) VALUES (1,'PRD','T',null,null,null,null,null,1,'system',to_date('21-DEC-05','DD-MON-RR'),'F',null,null);
Commit;
Exit;

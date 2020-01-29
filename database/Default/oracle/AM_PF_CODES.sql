SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('AM_PF_CODES');
end;
/

Insert into AM_PF_CODES (PF_CODE,PF_CODE_DESC,PF_CODE_STATUS,R_STATUS,BUSINESS_UNIT,AM_PF_CODES_PK) values ('PASS','Pass ','P','A','PRD',1);
Insert into AM_PF_CODES (PF_CODE,PF_CODE_DESC,PF_CODE_STATUS,R_STATUS,BUSINESS_UNIT,AM_PF_CODES_PK) values ('FAIL','Fail','F','A','PRD',2);
Insert into AM_PF_CODES (PF_CODE,PF_CODE_DESC,PF_CODE_STATUS,R_STATUS,BUSINESS_UNIT,AM_PF_CODES_PK) values ('N/A','Not Applicable','N','A','PRD',3);
Commit;
Exit;

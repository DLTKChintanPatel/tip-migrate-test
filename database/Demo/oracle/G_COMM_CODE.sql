SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('G_COMM_CODE');
end;
/
ALTER TABLE G_COMM_CODE DISABLE ALL TRIGGERS;
Insert into G_COMM_CODE (COMM_REF_NUM,COMM_DESC,R_STATUS,BUSINESS_UNIT,G_COMM_CODE_PK,OPPORTUNITY_COUNT) values ('DEMO-COMM-1','Demonstration Commodity Code','A','PRD',1,1);
Insert into G_COMM_CODE (COMM_REF_NUM,COMM_DESC,R_STATUS,BUSINESS_UNIT,G_COMM_CODE_PK,OPPORTUNITY_COUNT) values ('DEMO-COMM-2','Demonstration Commodity Code 2','A','PRD',2,1);
ALTER TABLE G_COMM_CODE ENABLE ALL TRIGGERS;
Commit;
Exit;
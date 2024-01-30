SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('SPC_RESULT_ID');
end;
/
INSERT INTO SPC_RESULT_ID (CRIT_SN,OPERATION_CODE,PART_NUMBER,MACHINE,NEXT_ID,BUSINESS_UNIT) VALUES (1,'FROM RI','DEMO-PN-BUY-1','FROMRI',1,'PRD');
Commit;
Exit;

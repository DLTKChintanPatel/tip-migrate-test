SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('G_WORK_ORDER_TYPE');
end;
/

INSERT INTO G_WORK_ORDER_TYPE (WORK_ORDER_TYPE,BUSINESS_UNIT,WORK_ORDER_TYPE_DESC,AUTO_ASSIGN_SERIAL_NUMBERS,R_STATUS,SUPPRESS_AUTO_CREATE_TC,UPDATE_UID_ON_REASSIGN) VALUES ('P','PRD','Production Work/Manufacturing Order','F','A','F',null);
Commit;
Exit;

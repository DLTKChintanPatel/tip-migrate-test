SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('GT_STOCK_ROOM');
end;
/

INSERT INTO GT_STOCK_ROOM (STOCK_ROOM,STOCK_ROOM_DESC,EMP_NUM_SCAN_ONLY,BUSINESS_UNIT,R_STATUS) VALUES ('00','Default Stock Room','F','PRD','A');
INSERT INTO GT_STOCK_ROOM (STOCK_ROOM,STOCK_ROOM_DESC,EMP_NUM_SCAN_ONLY,BUSINESS_UNIT,R_STATUS) VALUES ('01','Preventive Maintenance','F','PRD','A');
Commit;
Exit;

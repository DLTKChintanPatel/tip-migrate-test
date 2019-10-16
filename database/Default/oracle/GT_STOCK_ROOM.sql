SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('GT_STOCK_ROOM');
end;
/
ALTER TABLE GT_STOCK_ROOM DISABLE ALL TRIGGERS;

Insert into GT_STOCK_ROOM (STOCK_ROOM,STOCK_ROOM_DESC,EMP_NUM_SCAN_ONLY,BUSINESS_UNIT,R_STATUS,GT_STOCK_ROOM_PK) values ('00','Default Stock Room','F','PRD','A',1);
Insert into GT_STOCK_ROOM (STOCK_ROOM,STOCK_ROOM_DESC,EMP_NUM_SCAN_ONLY,BUSINESS_UNIT,R_STATUS,GT_STOCK_ROOM_PK) values ('01','Preventive Maintenance','F','PRD','A',2);
ALTER TABLE GT_STOCK_ROOM ENABLE ALL TRIGGERS;
Commit;
Exit;
SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('CA_STATUS');
end;
/
ALTER TABLE CA_STATUS DISABLE ALL TRIGGERS;

Insert into CA_STATUS (CA_STATUS,CA_STATUS_ORD,CA_STATUS_PK) values ('-',1,1);
Insert into CA_STATUS (CA_STATUS,CA_STATUS_ORD,CA_STATUS_PK) values ('CLS',7,2);
Insert into CA_STATUS (CA_STATUS,CA_STATUS_ORD,CA_STATUS_PK) values ('NEW',2,3);
Insert into CA_STATUS (CA_STATUS,CA_STATUS_ORD,CA_STATUS_PK) values ('VD',8,4);
Insert into CA_STATUS (CA_STATUS,CA_STATUS_ORD,CA_STATUS_PK) values ('WA',4,5);
Insert into CA_STATUS (CA_STATUS,CA_STATUS_ORD,CA_STATUS_PK) values ('WCA',3,6);
Insert into CA_STATUS (CA_STATUS,CA_STATUS_ORD,CA_STATUS_PK) values ('WCL',6,7);
Insert into CA_STATUS (CA_STATUS,CA_STATUS_ORD,CA_STATUS_PK) values ('WFL',5,8);
ALTER TABLE CA_STATUS ENABLE ALL TRIGGERS;
Commit;
Exit;
SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('Z_GLOBAL_ID');
end;
/
ALTER TABLE Z_GLOBAL_ID DISABLE ALL TRIGGERS;

Insert into Z_GLOBAL_ID (NAME,NEXT_ID) values ('CUSTOM_Q_OPERATION_ID',100000);
Insert into Z_GLOBAL_ID (NAME,NEXT_ID) values ('CUSTOM_QUERY_FIELD',100000);
ALTER TABLE Z_GLOBAL_ID ENABLE ALL TRIGGERS;
Commit;
Exit;
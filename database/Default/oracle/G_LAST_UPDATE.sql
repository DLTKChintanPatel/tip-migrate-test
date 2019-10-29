SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('G_LAST_UPDATE');
end;
/
ALTER TABLE G_LAST_UPDATE DISABLE ALL TRIGGERS;

Insert into G_LAST_UPDATE (NAME,LAST_UPDATE,G_LAST_UPDATE_PK) values ('MENU UPDATE',to_date('08-AUG-19','DD-MON-RR'),1);
ALTER TABLE G_LAST_UPDATE ENABLE ALL TRIGGERS;
Commit;
Exit;
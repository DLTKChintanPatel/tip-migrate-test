SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('G_WORK_ORDERS_AUDIT');
end;
/

ALTER TABLE G_WORK_ORDERS_AUDIT MODIFY ORDER_QTY FLOAT;

Commit;
Exit;

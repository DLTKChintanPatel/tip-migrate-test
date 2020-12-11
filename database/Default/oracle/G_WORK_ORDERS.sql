SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('G_WORK_ORDERS');
end;
/

ALTER TABLE G_WORK_ORDERS MODIFY ORDER_QTY NUMBER;

Commit;
Exit;
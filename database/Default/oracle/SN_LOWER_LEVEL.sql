SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('SN_LOWER_LEVEL');
end;
/

ALTER TABLE SN_LOWER_LEVEL MODIFY LL_QUANTITY NUMBER;

ALTER TABLE SN_LOWER_LEVEL MODIFY TOTAL_QUANTITY NUMBER;

Commit;
Exit;
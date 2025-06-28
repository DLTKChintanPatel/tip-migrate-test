SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('IP_TYPE_EXT');
end;
/


INSERT INTO IP_TYPE_EXT (IP_TYPE_PK, BUSINESS_UNIT, TYPE_CODE, TYPE_REV, INVOKE_TRACEABILITY_CONTROL_IP, PROMPT_USER_FOR_COM_INP_REV, FORCE_REVERSAL_COMMENT) 
VALUES (1, 'PRD', 'DEFAULT', 1, 'P', 'F', 'F');
Commit;
Exit;
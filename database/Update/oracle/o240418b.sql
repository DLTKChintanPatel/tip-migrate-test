/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 04/18/2024
   versions: 10.18.1
      issue: 2113613
       desc: Populating IP_TYPE_EXT with missing records.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o240418b';
  res := update_begin_step(filename, '10.18.1');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
      dbms_output.put_line(concat('execute ', filename));
        
      -- ----------------------------------------------------------------------
      --            Put all SQL statements here
      -- ----------------------------------------------------------------------

        INSERT INTO IP_TYPE_EXT (IP_TYPE_PK, BUSINESS_UNIT, TYPE_CODE, TYPE_REV, INVOKE_TRACEABILITY_CONTROL_IP, PROMPT_USER_FOR_COM_INP_REV, FORCE_REVERSAL_COMMENT) 
        SELECT IP_TYPE_PK, BUSINESS_UNIT, TYPE_CODE, TYPE_REV, 'P', 'F', 'F'
        FROM IP_TYPE
        WHERE IP_TYPE_PK NOT IN (SELECT IP_TYPE_PK FROM IP_TYPE_EXT);
        
      -- ----------------------------------------------------------------------
      -- This EXECUTE MUST be here to prevent this batch from running again
      -- ----------------------------------------------------------------------
      update_end_step(filename);
      commit;
      
    end;
  End If;     
END;
/
Exit;
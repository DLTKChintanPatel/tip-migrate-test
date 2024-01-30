/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Paul K.
       date: 09/28/2020
   versions: 10.0.0.15
      issue: TWJ-1701
       desc: Add Assigned To to the quickfind for Receiving Inspection
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200928d';
  res := update_begin_step(filename, '10.0.0.15');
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

          BEGIN
            insert into q_type_quickfield (q_type, q_field_id, q_order, q_op_group_name, modal_name) values('RI', 342, 4, 'textfind', 'approvalFindForm');
          EXCEPTION
            WHEN DUP_VAL_ON_INDEX THEN
              NULL;
          END;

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



/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: ENOSIS
   date: 06/19/2020
   versions: 10.0.0.13
   issue: TWJ-103
   desc: change Column type of tool_num column in GT_CUSTOM_DATA
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
BEGIN
  filename := 'o200620a';
  res := update_begin_step(filename, '10.0.0.13');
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
          Execute Immediate 'ALTER TABLE GT_CUSTOM_DATA MODIFY TOOL_NUM VARCHAR2(32 CHAR)';
        EXCEPTION
          WHEN column_not_exists THEN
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
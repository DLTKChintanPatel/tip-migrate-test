/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 25/05/2022
   versions: 10.0.0.17
      issue: TWJ-7696
       desc: Set SPEC_INST_SN column of G_PLAN_APPR table from NULL to 0.
*/
DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o220525a';
  res := update_begin_step(filename, '10.0.0.17');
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
          Execute Immediate 'UPDATE G_PLAN_APPR SET SPEC_INST_SN = 0 WHERE SPEC_INST_SN IS NULL';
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


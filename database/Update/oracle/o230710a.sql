/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 07/10/2023
   versions: 10.0.0.17
      issue: TWJ-10762
       desc: Update CM_RECORD_PK to Null in G_MANUFACTURING_PLAN for all void CMs
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);

BEGIN
  filename := 'o230710a';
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
      --			Put all SQL statements here
      -- ----------------------------------------------------------------------
      BEGIN
        UPDATE (
          SELECT G_MANUFACTURING_PLAN.CM_RECORD_PK
          FROM G_MANUFACTURING_PLAN
          INNER JOIN CM_RECORD ON CM_RECORD.CM_RECORD_PK = G_MANUFACTURING_PLAN.CM_RECORD_PK
          WHERE CM_RECORD.CM_STATUS = 'VD'
        ) t
        SET t.CM_RECORD_PK = NULL;
        EXCEPTION
          WHEN column_not_exists THEN NULL;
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
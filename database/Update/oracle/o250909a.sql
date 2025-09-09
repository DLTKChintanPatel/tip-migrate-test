/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: TIP Technologies
       date: 09/09/2025
   versions: 10.19.6
      issue: 2420272
       desc: Add “Date Completed” field into Q_Field and Q_TYPE_FIELDS table for In-Process Inspection Module
*/

set serveroutput on;


DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o250909a';
  res := update_begin_step(filename, '10.19.6');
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
      -- Insert into Q_FIELD table
      INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER)
      SELECT
          NVL(MAX(ID), 0) + 1 as ID,
          'DATE_INSPECTION_COMPLETED' as DISPLAY_KEY,
          'IP_GROUP' as GROUPING_KEY,
          'date' as Q_OP_GROUP_NAME,
          'IP_RECORD.DATE_COMPLETED' as DB_FIELD,
          'F' as FORCE_UPPER
      FROM Q_FIELD
      WHERE ID < 100000;

      -- Insert into Q_TYPE_FIELDS table
      INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME)
      SELECT
          'IP' as Q_TYPE,
          qf.ID as Q_FIELD_ID,
          NVL(MAX(qtf.Q_ORDER), 0) + 1 as Q_ORDER,
          'IP_GROUP' as GROUPING_KEY,
          'date' as Q_OP_GROUP_NAME,
          NULL as MRU_NAME,
          NULL as MODAL_NAME
      FROM Q_FIELD qf, Q_TYPE_FIELDS qtf
      WHERE qf.DISPLAY_KEY = 'DATE_INSPECTION_COMPLETED'
        AND qtf.Q_TYPE = 'IP'
      GROUP BY qf.ID;

      COMMIT;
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
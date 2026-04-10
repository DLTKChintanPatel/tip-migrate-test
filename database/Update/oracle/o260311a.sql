/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
   mods by: Pranay Rane
   date: 03/11/2026
   versions: 10.19.11
   issue: Bug 2517554 - Multiple receivers do not show proper lot quantities in nc
   desc: Multiple receivers do not show proper lot quantities in nc
New Fields: LOT_QTY
*/

set serveroutput on;

DECLARE
  filename varchar(10);
  res NUMBER;
  v_column_exists NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o260311a';
  res := update_begin_step(filename, '10.19.11');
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

      -- Add LOT_QTY column if it doesn't exist
      BEGIN
        SELECT COUNT(*) INTO v_column_exists
        FROM user_tab_columns
        WHERE table_name = 'NC_MULTIPLE_RECEIVERS'
        AND column_name = 'LOT_QTY';

        IF v_column_exists = 0 THEN
          dbms_output.put_line('Adding LOT_QTY column to NC_MULTIPLE_RECEIVERS');
          Execute Immediate 'ALTER TABLE NC_MULTIPLE_RECEIVERS ADD LOT_QTY NUMBER(14,4) DEFAULT 0';
          dbms_output.put_line('Successfully added LOT_QTY column');
        ELSE
          dbms_output.put_line('LOT_QTY column already exists in NC_MULTIPLE_RECEIVERS');
        END IF;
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

/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/26/2020
   versions: 10.0.0.15
      issue: TWJ-2038
       desc: Drop GROUP_NOTE_MTSN and GROUP_NOTE_ATTACH_GRP from SN_TRANS_HIST table
*/

set serveroutput on;


DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists NUMBER := 0;
BEGIN
  filename := 'o201126c';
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
        --			Put all SQL statements here
        -- ----------------------------------------------------------------------

        Select count(*) into v_column_exists
        from user_tab_cols
        where upper(column_name) = 'GROUP_NOTE_MTSN'
          and upper(table_name) = 'SN_TRANS_HIST';
        
        if (v_column_exists > 0) then
          EXECUTE IMMEDIATE 'ALTER TABLE SN_TRANS_HIST DROP COLUMN GROUP_NOTE_MTSN';
        end if;

        Select count(*) into v_column_exists
        from user_tab_cols
        where upper(column_name) = 'GROUP_NOTE_ATTACH_GRP'
          and upper(table_name) = 'SN_TRANS_HIST';
        
        if (v_column_exists > 0) then
          EXECUTE IMMEDIATE 'ALTER TABLE SN_TRANS_HIST DROP COLUMN GROUP_NOTE_ATTACH_GRP';
        end if;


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
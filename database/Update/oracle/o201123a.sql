/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/23/2020
   versions: 10.0.0.15
      issue: TWJ-2038
       desc: Add columns to the SFE_WORK_ORDER_GROUPS, SFE_WORK_ORDER_GROUPS_HIST and SN_TRANS_HIST table
*/

set serveroutput on;


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o201123a';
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

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE SFE_WORK_ORDER_GROUPS ADD GROUP_NOTE_MTSN NUMBER(10, 0) DEFAULT 0 NOT NULL';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE SFE_WORK_ORDER_GROUPS_HIST ADD GROUP_NOTE_MTSN NUMBER(10, 0) DEFAULT 0 NOT NULL';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE SFE_WORK_ORDER_GROUPS ADD GROUP_NOTE_ATTACH_GRP NUMBER(10, 0) DEFAULT 0 NOT NULL';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE SFE_WORK_ORDER_GROUPS_HIST ADD GROUP_NOTE_ATTACH_GRP NUMBER(10, 0) DEFAULT 0 NOT NULL';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE SFE_WORK_ORDER_GROUPS ADD SERIALNUM varchar2(40 CHAR)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE SFE_WORK_ORDER_GROUPS_HIST ADD SERIALNUM varchar2(40 CHAR)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE SN_TRANS_HIST ADD GROUP_NOTE_MTSN NUMBER(10, 0) DEFAULT 0 NOT NULL';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;

      BEGIN
        EXECUTE IMMEDIATE 'ALTER TABLE SN_TRANS_HIST ADD GROUP_NOTE_ATTACH_GRP NUMBER(10, 0) DEFAULT 0 NOT NULL';
      EXCEPTION
        WHEN column_exists THEN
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
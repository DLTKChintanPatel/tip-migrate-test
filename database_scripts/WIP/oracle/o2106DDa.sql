/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 06/DD/2021
   versions: 10.0.0.16
      issue: TWJ-2119
       desc: New column SPLIT_FROM_NCNUMBER in Table NC_LINE and NC_LINE_HIST and Query builder
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o2106DDa';
  res := update_begin_step(filename, '10.0.0.16');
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
            Execute Immediate 'ALTER TABLE NCLINE ADD SPLIT_FROM_NCNUMBER VARCHAR2(10 CHAR)';
        EXCEPTION
        WHEN column_exists THEN
            NULL;
        END;

        BEGIN
            Execute Immediate 'ALTER TABLE NCLINE_HIST ADD SPLIT_FROM_NCNUMBER VARCHAR2(10 CHAR)';
        EXCEPTION
        WHEN column_exists THEN
            NULL;
        END;

        BEGIN
            Execute Immediate 'ALTER TABLE NCLINE_D ADD SPLIT_FROM_NCNUMBER VARCHAR2(10 CHAR)';
        EXCEPTION
        WHEN column_exists THEN
            NULL;
        END;

        BEGIN
            Execute Immediate 'ALTER TABLE NCLINE_D_HIST ADD SPLIT_FROM_NCNUMBER VARCHAR2(10 CHAR)';
        EXCEPTION
        WHEN column_exists THEN
            NULL;
        END;

        
        BEGIN 
            INSERT INTO Q_FIELD (ID, DISPLAY_KEY, GROUPING_KEY, Q_OP_GROUP_NAME, DB_FIELD, FORCE_UPPER) VALUES(1174, 'SPLIT_FROM_NC_NUMBER', 'NC_LINE_GROUP', 'text', 'NCLINE.SPLIT_FROM_NCNUMBER', 'T');
        EXCEPTION
        WHEN DUP_VAL_ON_INDEX THEN
            NULL;
        END;


        BEGIN 
              INSERT INTO Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) VALUES('NC', 1174, 166, NULL, 'text', NULL, NULL);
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

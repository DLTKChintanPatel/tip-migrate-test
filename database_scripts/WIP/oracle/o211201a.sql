/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/01/2021
   versions: 10.0.0.16
      issue: TWJ-5723
       desc: Setting default value 'T' to column APPLIES_TO_NC of G_OPERATION and G_OPERATION_HIST table and updating all existing records of G_OPERATION table.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
BEGIN
  filename := 'o211201a';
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
        --			Put all SQL statements here
        -- ----------------------------------------------------------------------
      
        BEGIN
            select count(*) into res from user_tab_columns where table_name = 'G_OPERATION' and column_name = 'APPLIES_TO_NC' and DATA_DEFAULT IS NOT NULL;
            if res = 0 then
                begin
                    Execute Immediate 'ALTER TABLE G_OPERATION MODIFY APPLIES_TO_NC VARCHAR2(1 CHAR) DEFAULT ''T''';
                end;
            end if;
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;


        BEGIN
            select count(*) into res from user_tab_columns where table_name = 'G_OPERATION_HIST' and column_name = 'APPLIES_TO_NC' and DATA_DEFAULT IS NOT NULL;
            if res = 0 then
                begin
                    Execute Immediate 'ALTER TABLE G_OPERATION_HIST MODIFY APPLIES_TO_NC VARCHAR2(1 CHAR) DEFAULT ''T''';
                end;
            end if;
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        WHEN column_not_exists THEN
            NULL;
        END;


        BEGIN
            Execute Immediate 'UPDATE G_OPERATION SET APPLIES_TO_NC = ''T''';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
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
/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: TIP
       date: 03/27/2023
   versions: 10.0.0.17
      issue: TWJ-8815
       desc: Add new column NOTIFICATION in tables G_DM_CUSTOMER_REL, G_DM_VENDOR_REL and G_DM_VENDOR_REL_HIST 
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o230327a';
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
          Execute Immediate 'ALTER TABLE G_DM_CUSTOMER_REL ADD NOTIFICATION VARCHAR2(1 CHAR) DEFAULT ''T''';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;
          
        BEGIN
          Execute Immediate 'ALTER TABLE G_DM_VENDOR_REL ADD NOTIFICATION VARCHAR2(1 CHAR) DEFAULT ''T''';
        EXCEPTION
          WHEN column_exists THEN
            NULL;
        END;

        BEGIN
          Execute Immediate 'ALTER TABLE G_DM_VENDOR_REL_HIST ADD NOTIFICATION VARCHAR2(1 CHAR) DEFAULT ''T''';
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
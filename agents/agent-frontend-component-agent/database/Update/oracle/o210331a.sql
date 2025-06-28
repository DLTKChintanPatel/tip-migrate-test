/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Chintan
   date: 03/31/2021
   versions: 10.0.0.16
   issue: TWJ-2087
   desc: New database field in RI_RECORD, RI_RECORD_AUDIT, G_ITEM_MASTER and RI_SETUP table
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o210331a';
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
            Execute Immediate 'ALTER TABLE RI_RECORD ADD LOCATION_ACCEPT VARCHAR2(60 CHAR)';
          EXCEPTION
            WHEN column_exists THEN
              NULL;
          END;

		  BEGIN
            Execute Immediate 'ALTER TABLE RI_RECORD_AUDIT ADD LOCATION_ACCEPT VARCHAR2(60 CHAR)';
          EXCEPTION
            WHEN column_exists THEN
              NULL;
          END;
		  
		  BEGIN
            Execute Immediate 'ALTER TABLE G_ITEM_MASTER ADD DFLT_LOCATION_ACCEPT VARCHAR2(60 CHAR)';
          EXCEPTION
            WHEN column_exists THEN
              NULL;
          END;
		  
		  BEGIN
            Execute Immediate 'ALTER TABLE RI_SETUP ADD LOCATION_ACCEPT_VALIDATE VARCHAR2(1 CHAR) DEFAULT(''O'') NOT NULL';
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
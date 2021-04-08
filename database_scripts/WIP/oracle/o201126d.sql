/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/26/2020
   versions: 10.0.0.15
      issue: TWJ-4634
       desc: Fix precision of columns TREND_LOW, TREND_HIGH in G_DASHBOARD_CONFIG_WEB table
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
BEGIN
  filename := 'o201126d';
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
    
    Execute Immediate 'CREATE TABLE G_DASHBOARD_CONFIG_WEB_BACKUP AS SELECT * FROM G_DASHBOARD_CONFIG_WEB';

    Execute Immediate 'TRUNCATE TABLE G_DASHBOARD_CONFIG_WEB';

    Execute Immediate 'ALTER TABLE G_DASHBOARD_CONFIG_WEB MODIFY TREND_LOW NUMERIC(10,4)';
    Execute Immediate 'ALTER TABLE G_DASHBOARD_CONFIG_WEB MODIFY TREND_HIGH NUMERIC(10,4)';

    Execute Immediate 'INSERT INTO G_DASHBOARD_CONFIG_WEB SELECT * FROM G_DASHBOARD_CONFIG_WEB_BACKUP';

    Execute Immediate 'DROP TABLE G_DASHBOARD_CONFIG_WEB_BACKUP';
    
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
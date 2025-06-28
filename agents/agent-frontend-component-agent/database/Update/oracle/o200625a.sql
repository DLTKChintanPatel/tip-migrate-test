/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/18/2020
   versions: WEB
      issue: TWJ-10
       desc: Add new columns in G_DASHBOARD_CONFIG_WEB entity
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200625a';
  res := update_begin_step(filename, '10.0.0.13');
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
		Execute Immediate 'ALTER TABLE G_DASHBOARD_CONFIG_WEB ADD TREND_HIGH NUMERIC(14,4)';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE G_DASHBOARD_CONFIG_WEB ADD TREND_LOW NUMERIC(14,4)';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE G_DASHBOARD_CONFIG_WEB ADD POINTS_TO_PLOT NUMERIC(10,0)  DEFAULT 100 NOT NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;

      BEGIN
		Execute Immediate 'ALTER TABLE G_DASHBOARD_CONFIG_WEB ADD POINTS_TO_SAVE NUMERIC(10,0)  DEFAULT 9999 NOT NULL';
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

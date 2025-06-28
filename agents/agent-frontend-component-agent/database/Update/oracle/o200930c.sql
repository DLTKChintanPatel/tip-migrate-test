/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 09/30/2020
   versions: WEB
   issue: TWJ-1036
   desc: Add new fields in G_DASHBOARD_CHART and G_DASHBOARD_USER_WEB
   New Fields: CHART_ORDER, X_LABEL, Y_LABEL
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200930c';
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
      Execute Immediate
	    'alter table G_DASHBOARD_USER_WEB add CHART_ORDER number(10, 0)';
      EXCEPTION
        WHEN column_exists THEN
            NULL;
        END;
	  
	  BEGIN
      Execute Immediate
	    'alter table G_DASHBOARD_CHART add X_LABEL varchar2(80 char) default ''Time''';
      EXCEPTION
        WHEN column_exists THEN
            NULL;
        END;
	  
	  BEGIN
      Execute Immediate
	    'alter table G_DASHBOARD_CHART add Y_LABEL varchar2(80 char) default ''Value''';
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
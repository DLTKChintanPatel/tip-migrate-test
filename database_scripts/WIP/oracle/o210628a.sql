/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 06/28/2021
   versions: 10.0.0.16
   issue: TWJ-2687
   desc: Update notification template content for dashboard escaping html tag sybmol
*/
set serveroutput on;
DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o210628a';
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

    UPDATE G_NOTIFICATION_TEMPLATE
    SET CONTENT = REPLACE(REPLACE(REPLACE(CONTENT, '<Trend Name>', '&lt;Trend Name&gt;'), '<Limit>', '&lt;Limit&gt;'), '<Value>', '&lt;Value&gt;'),
    MODULE_TYPE = 'DASHBO'
    WHERE MODULE_TYPE IN ('DASHBO', 'DashBo') 
    AND DESCRIPTION IN ('Default High Alert Notification', 'Default Low Alert Notification')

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

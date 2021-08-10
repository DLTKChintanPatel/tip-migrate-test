/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 08/09/2021
   versions: 10.0.0.16
      issue: TWJ-5503
       desc: Fixing query fields for GT Process
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o210809a';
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

      update Q_FIELD set DB_FIELD = 'GT_PREVENT_MAINTENANCE.PM_TYPE' where "ID" = 996;

	  update Q_FIELD set DB_FIELD = 'GT_PREVENT_MAINTENANCE.LAST_PM_DATE', DISPLAY_KEY = 'LAST_PM_DATE' where "ID" = 999;

      update Q_FIELD set DB_FIELD = 'GT_PREVENT_MAINTENANCE.PM_DUE_DATE', DISPLAY_KEY = 'PM_DUE_DATE' where "ID" = 1000;
      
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
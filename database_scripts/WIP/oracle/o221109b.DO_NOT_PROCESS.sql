/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Ingnt3. 1989-2022
   mods by: Enosis
   date: 11/09/2022
   versions: 10.0.0.17
   issue: TWJ-7194
   desc: Add module code in default notification template for existing data in G_NOTIFICATION_TEMPLATE table.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o221109b';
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
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
	
     UPDATE (SELECT * FROM G_NOTIFICATION_TEMPLATE gnt2 WHERE  DESCRIPTION IN ('Default Escalation Template', 'Default Warn User Template', 'Default Task Plan Template', 'Default Reassignment Template')
     AND MODULE_TYPE IN ('RSK', 'FME', 'APQ', 'CM') AND (SELECT COUNT(*) FROM G_NOTIFICATION_TEMPLATE gnt3 WHERE gnt3.DESCRIPTION  = SUBSTR(gnt2.DESCRIPTION,1,8) || gnt2.MODULE_TYPE || ' ' || SUBSTR(gnt2.DESCRIPTION, 9) 
     AND gnt2.BUSINESS_UNIT = gnt3.BUSINESS_UNIT  AND gnt2.MODULE_TYPE = gnt3.MODULE_TYPE) = 0) g_noti_temp SET g_noti_temp.DESCRIPTION =   SUBSTR(g_noti_temp.DESCRIPTION,1,8) || g_noti_temp.MODULE_TYPE || ' ' || SUBSTR(g_noti_temp.DESCRIPTION, 9);
		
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

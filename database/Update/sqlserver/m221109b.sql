/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Ingnt3. 1989-2022
   mods by: Enosis
   date: 11/09/2022
   versions: 10.0.0.17
   issue: TWJ-7194
   desc: Add module code in default notification template for existing data in G_NOTIFICATION_TEMPLATE table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm221109b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
if @res = 1
Begin
  PRINT 'skipped ' + @filename 
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------


UPDATE G_NOTI_TEMP SET G_NOTI_TEMP.DESCRIPTION = STUFF(G_NOTI_TEMP.DESCRIPTION, 9, 0, G_NOTI_TEMP.MODULE_TYPE+' ') 
FROM (SELECT * FROM G_NOTIFICATION_TEMPLATE gnt2 WHERE  DESCRIPTION IN 
('Default Escalation Template', 'Default Warn User Template', 'Default Task Plan Template', 'Default Reassignment Template')
and MODULE_TYPE IN ('RSK', 'FME', 'APQ', 'CM') AND (SELECT COUNT(*) 
FROM G_NOTIFICATION_TEMPLATE gnt3 WHERE gnt3.DESCRIPTION  = STUFF(gnt2.DESCRIPTION, 9, 0, gnt2.MODULE_TYPE+' ') 
and gnt2.BUSINESS_UNIT = gnt3.BUSINESS_UNIT  and gnt2.MODULE_TYPE = gnt3.MODULE_TYPE) = 0) G_NOTI_TEMP ;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
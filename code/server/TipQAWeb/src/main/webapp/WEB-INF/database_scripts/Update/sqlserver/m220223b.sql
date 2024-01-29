/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 02/23/2021
   versions: 10.0.0.17
      issue: TWJ-6079
       desc: Updating Sfe Inspection Notification Template subject.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm220223b'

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

    UPDATE G_NOTIFICATION_TEMPLATE SET SUBJECT = 'TIPQA Alert - Inspection Required for the following:  Work Order <Work Order> Step <Step Order> Operation <Operation Code> Action Item <Action Item #>' 
	WHERE MODULE_TYPE = 'OPERATION_CODE' AND DESCRIPTION = 'Shop Floor Inspection Notification';

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
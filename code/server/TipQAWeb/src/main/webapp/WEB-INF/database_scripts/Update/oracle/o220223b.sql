/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 02/23/2022
   versions: 10.0.0.17
      issue: TWJ-6079
       desc: Updating Sfe Inspection Notification Template subject.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o220223b';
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
      
      UPDATE G_NOTIFICATION_TEMPLATE SET SUBJECT = 'TIPQA Alert - Inspection Required for the following:  Work Order <Work Order> Step <Step Order> Operation <Operation Code> Action Item <Action Item #>' 
	  WHERE MODULE_TYPE = 'OPERATION_CODE' AND DESCRIPTION = 'Shop Floor Inspection Notification';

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
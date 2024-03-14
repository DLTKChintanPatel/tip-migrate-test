/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/21/2021
   versions: 10.0.0.16
      issue: TWJ-832
       desc: Updating FME Default Task Plan Template content.
*/

set define off;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o211221b';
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
      
      UPDATE G_NOTIFICATION_TEMPLATE SET CONTENT = '<p>Failure Mode &amp; Effects FME Document &lt;FME Number&gt; at Status &lt;FME Status&gt; in Business Unit &lt;Business Unit&gt;  &lt;Task Item&gt; was assigned to &lt;Task Assigned To&gt; (&lt;Task Assigned To Details&gt;) on &lt;Date Modified&gt; by &lt;Who Modified&gt; ( &lt;Who Modified Details&gt; ) on &lt;Date Modified&gt;</p><p><br></p><p>Task Date Due: &lt;Task Due Date&gt;</p><p><br></p><p>&lt;Record Link&gt;</p><p><br></p>' WHERE MODULE_TYPE = 'FME' AND DESCRIPTION = 'Default Task Plan Template';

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
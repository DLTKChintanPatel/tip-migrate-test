/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 12/17/2019
   versions: 10.0.0.09
      issue: 39027
       desc: Make change to display_key to differentiate NC/CA assigned to and NC/CA task plan assigned to
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191217a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.09';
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
	UPDATE Q_FIELD
	SET DISPLAY_KEY = 'TASK_ASSIGNED_TO'
	WHERE ID IN (840, 841);
	
	execute update_end_step @p_update_filename = @filename;
end
go
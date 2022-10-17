/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 10/14/2022
   versions: 10.0.0.17
      issue: TWJ-8168
       desc: Update Q_CHOICE table so that Work Order Status options show proper labels  	
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm221014d'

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
	
	UPDATE Q_CHOICE SET DISPLAY_KEY = 'RELEASED' WHERE OP_ID = 202 AND Q_VALUE = 'REL';
	UPDATE Q_CHOICE SET DISPLAY_KEY = 'STARTED' WHERE OP_ID = 202 AND Q_VALUE = 'WIP';
	UPDATE Q_CHOICE SET DISPLAY_KEY = 'CANCELLED', Q_ORDER = 4 WHERE OP_ID = 202 AND Q_VALUE = 'CLS';

    SELECT @cnt = COUNT(1) FROM Q_CHOICE WHERE Q_VALUE = 'CMP' AND OP_ID = 202;
    IF @cnt < 1
    BEGIN
      INSERT INTO Q_CHOICE (OP_ID, Q_ORDER, Q_VALUE, DISPLAY_KEY)
      VALUES(202, 3, 'CMP', 'COMPLETE');
    End;

	  
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

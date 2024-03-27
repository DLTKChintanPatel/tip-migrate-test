/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 03/27/2024
   versions: 10.19.1
   issue: 1913518
   desc: Change order of Personnel Id and Login Id in TM > PM > Quick Find
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm240327b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19.1';
if @res = 1
Begin
  PRINT 'skipped ' + @filename 
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename;
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	
    UPDATE Q_TYPE_QUICKFIELD SET Q_ORDER = 1 
	WHERE Q_TYPE = 'TM_PM' AND Q_FIELD_ID = 654;
	
	UPDATE Q_TYPE_QUICKFIELD SET Q_ORDER = 2 
	WHERE Q_TYPE = 'TM_PM' AND Q_FIELD_ID = 653;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	execute update_end_step @p_update_filename = @filename;
end
go
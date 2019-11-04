/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/12/2019
    versions: WEB
      issue: TQ-592
       desc: refactor bad operation data, if an opreation has plan number NULL then plan revision must be NULL
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190912b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.05';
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
	UPDATE G_OPERATION SET PLAN_REVISION = NULL WHERE PLAN_NUMBER IS NULL;
    UPDATE G_OPERATION_EXT SET PLAN_REVISION = NULL WHERE PLAN_NUMBER IS NULL;
    UPDATE G_OPERATION_HIST SET PLAN_REVISION = NULL WHERE PLAN_NUMBER IS NULL;

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;	
	
end
go

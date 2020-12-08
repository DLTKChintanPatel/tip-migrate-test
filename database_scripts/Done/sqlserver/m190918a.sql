/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/18/2019
   versions: 
      issue: 
       desc: Add new fields to G_HOST_TRANS 
 New Fields: TASK_ID, PROJECT_ID, LOCATOR_ID
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190918a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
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
	set @ex = dbo.columnExists('G_HOST_TRANS', 'TASK_ID');
	if @ex < 1
	begin
		ALTER TABLE G_HOST_TRANS ADD TASK_ID NUMERIC(10,0);	
	end;
    set @ex = dbo.columnExists('G_HOST_TRANS', 'PROJECT_ID');
	if @ex < 1
	begin
		ALTER TABLE G_HOST_TRANS ADD PROJECT_ID NUMERIC(10,0);	
	end;
    set @ex = dbo.columnExists('G_HOST_TRANS', 'LOCATOR_ID');
	if @ex < 1
	begin
		ALTER TABLE G_HOST_TRANS ADD LOCATOR_ID NUMERIC(10,0);	
	end;
	

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;	
	
end
go

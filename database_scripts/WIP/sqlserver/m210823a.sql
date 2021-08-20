/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 08/23/2021
   versions: 10.0.0.16
      issue: TWJ-1741
       desc: Update Max Record Count to 5000 in G_SETUP 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm210823a'
DECLARE @ex int

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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
	
	set @ex = dbo.columnExists('G_SETUP', 'MAX_RECORD_COUNT');
	if @ex > 0
	begin
		UPDATE G_SETUP SET MAX_RECORD_COUNT = 5000 
      	WHERE GSETUP_SN = (SELECT max(GSETUP_SN) FROM G_SETUP)
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

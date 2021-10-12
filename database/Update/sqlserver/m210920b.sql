/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 09/20/2021
   versions: 10.0.0.16
      issue: TWJ-4719
       desc: Fix the unique index for SN_EVENT;
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210920b'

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



	set @ex = dbo.indexExists('SN_EVENT', 'SN_EVENT_PK001');
	if @ex > 0
	begin
		DROP INDEX SN_EVENT_PK001 ON SN_EVENT;
		set @ex = dbo.indexExists('SN_EVENT', 'SN_EVENT001');
		if @ex < 1
		begin
			CREATE UNIQUE INDEX "SN_EVENT001" ON SN_EVENT (EVENT_TYPE, BUSINESS_UNIT);
		end;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

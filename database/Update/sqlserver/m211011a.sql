/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 10/11/2021
   versions: 10.0.0.16
      issue: TWJ-6064
       desc: Adding RECEIVE_APQ_EMAIL to AC_IDS, AC_IDS_AUDIT, and STG_PERSONNEL
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211011a'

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

	set @ex = dbo.columnExists('AC_IDS', 'RECEIVE_APQ_EMAIL');
	if @ex < 1
	begin
		ALTER TABLE AC_IDS ADD RECEIVE_APQ_EMAIL nvarchar(1) default 'F' with values;
	end;

	set @ex = dbo.columnExists('AC_IDS_AUDIT', 'RECEIVE_APQ_EMAIL');
	if @ex < 1
	begin
		ALTER TABLE AC_IDS_AUDIT ADD RECEIVE_APQ_EMAIL nvarchar(1) default 'F' with values;
	end;

	set @ex = dbo.columnExists('STG_PERSONNEL', 'RECEIVE_APQ_EMAIL');
	if @ex < 1
	begin
		ALTER TABLE STG_PERSONNEL ADD RECEIVE_APQ_EMAIL nvarchar(1) default 'F' with values;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
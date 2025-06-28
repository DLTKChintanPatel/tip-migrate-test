/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: tab
   date: 07/28/2021
   versions: 10.0.0.16
   issue: TWJ-832
   desc:  Fix FME_TYPE_HIST BUSINESS_UNIT to be not null again
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210728c'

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

	set @ex = dbo.indexExists('FME_TYPE_HIST', 'FME_TYPE_HIST001');
	if @ex > 0
	begin
		drop index FME_TYPE_HIST001 on FME_TYPE_HIST;
	end;


	set @ex = dbo.columnExists('FME_TYPE_HIST', 'BUSINESS_UNIT');
	if @ex > 0
	begin
		alter table FME_TYPE_HIST alter column BUSINESS_UNIT nvarchar(3) not null;
		create unique index FME_TYPE_HIST001 on FME_TYPE_HIST ("TYPE", TYPE_REV, BUSINESS_UNIT);
	end;
		
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
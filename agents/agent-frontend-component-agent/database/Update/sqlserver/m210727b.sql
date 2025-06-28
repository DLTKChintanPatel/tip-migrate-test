/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: tab
   date: 07/27/2021
   versions: 10.0.0.16
   issue: TWJ-832
   desc:  Fix incorrect FME_TYPE_HIST BUSINESS_UNIT column width
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210727b'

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

		
	set @ex = dbo.columnExists('FME_TYPE_HIST', 'BUSINESS_UNIT');
	if @ex > 0
	begin
		alter table FME_TYPE_HIST alter column BUSINESS_UNIT nvarchar(3);
	end;
		
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
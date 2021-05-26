/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Chintan
   date: 05/26/2021
   versions: 10.0.0.16
   issue: TWJ-5314
   desc:  Added new column FORCE_RE_AUTHENTICATION_FOR_APPROVAL to G_BUSINESS_UNIT to table 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210526a'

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

	
	set @ex = dbo.columnExists('G_BUSINESS_UNIT', 'FORCE_RE_AUTHENTICATION_FOR_APPROVAL');
    if @ex < 1
    begin
        ALTER TABLE G_BUSINESS_UNIT ADD FORCE_RE_AUTHENTICATION_FOR_APPROVAL nvarchar(1) DEFAULT 'T';
    end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

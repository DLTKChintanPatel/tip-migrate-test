/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/17/2020
   versions: 10.0.0.15
      issue: TWJ-1032
       desc: Add ATTACHMENT_GRP column into CA_AGING, CH_AGING, DM_AGING and NC_AGING table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200917c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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

	set @ex = dbo.columnExists('CA_AGING', 'ATTACHMENT_GRP');
	if @ex < 1
	begin
		ALTER TABLE CA_AGING ADD ATTACHMENT_GRP NUMERIC(10,0);
	end;
	
	set @ex = dbo.columnExists('CH_AGING', 'ATTACHMENT_GRP');
	if @ex < 1
	begin
		ALTER TABLE CH_AGING ADD ATTACHMENT_GRP NUMERIC(10,0);
	end;
	
	set @ex = dbo.columnExists('DM_AGING', 'ATTACHMENT_GRP');
	if @ex < 1
	begin
		ALTER TABLE DM_AGING ADD ATTACHMENT_GRP NUMERIC(10,0);
	end;
	
	set @ex = dbo.columnExists('NC_AGING', 'ATTACHMENT_GRP');
	if @ex < 1
	begin
		ALTER TABLE NC_AGING ADD ATTACHMENT_GRP NUMERIC(10,0);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

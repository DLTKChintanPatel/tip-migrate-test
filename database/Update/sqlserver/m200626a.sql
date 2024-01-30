/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: tab
       date: 06/26/2020
   versions: WEB
      issue: TWJ-274
       desc: Updating RI_SETUP and IP_SETUP to include the column AUTO_EXP_CRIT_INSTR, defaulting to 'F'
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200626a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.13';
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

	set @ex = dbo.columnExists('RI_SETUP', 'AUTO_EXP_CRIT_INSTR');
	if @ex < 1
	begin
		ALTER TABLE RI_SETUP ADD AUTO_EXP_CRIT_INSTR NVARCHAR(1) NOT NULL DEFAULT ('F');
	end;

	set @ex = dbo.columnExists('IP_SETUP', 'AUTO_EXP_CRIT_INSTR');
	if @ex < 1
	begin
		ALTER TABLE IP_SETUP ADD AUTO_EXP_CRIT_INSTR NVARCHAR(1) NOT NULL DEFAULT ('F');
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
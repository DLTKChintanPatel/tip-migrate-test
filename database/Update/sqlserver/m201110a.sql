/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/10/2020
   versions: WEB
      issue: TWJ-2064
       desc: Updating IP_SETUP to include the column INCL_IP_SPEC_CRIT_IN_SFE, defaulting to 'T'
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201110a'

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

	set @ex = dbo.columnExists('IP_SETUP', 'INCL_IP_SPEC_CRIT_IN_SFE');
	if @ex < 1
	begin
		ALTER TABLE IP_SETUP ADD INCL_IP_SPEC_CRIT_IN_SFE NVARCHAR(1) NOT NULL DEFAULT ('T') WITH VALUES;
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
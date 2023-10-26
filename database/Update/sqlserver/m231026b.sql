/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
   mods by: Enosis
   date: 10/26/2023
   versions: 10.18
   issue: 1878730
   desc:  Add column 'SHOW_PRIMARY_INTERNAL_CONTRACT'  in SR_VENDOR_LETTER table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm231026b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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

	set @ex = dbo.columnExists('SR_VENDOR_LETTER', 'SHOW_PRIMARY_INTERNAL_CONTRACT');
	if @ex < 1
	begin
	  ALTER TABLE SR_VENDOR_LETTER ADD SHOW_PRIMARY_INTERNAL_CONTRACT nvarchar(1) DEFAULT ('F') NOT NULL;
	end;
	
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

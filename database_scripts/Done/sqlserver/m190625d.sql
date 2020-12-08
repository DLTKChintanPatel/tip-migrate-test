/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/19/2019
   versions: WEB
      issue: 
       desc: Add column to  DFLT_OPN_CNTNR_TRNCTN  TCM_INV_STAT table.
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190625d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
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
	set @ex = dbo.columnExists('TCM_INV_STAT', 'DFLT_OPN_CNTNR_TRNCTN');
	if @ex < 1
	begin
		Alter Table TCM_INV_STAT Add DFLT_OPN_CNTNR_TRNCTN nvarchar(1);	
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

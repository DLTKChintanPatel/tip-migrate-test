/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/31/2019
   versions: WEB
      issue: 
       desc:
 New Fields: CLAUSE_TEXT 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int 
select @filename = 'm190731c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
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
	set @ex = dbo.columnExists('STG_CLAUSE_CODE', 'CLAUSE_TEXT');
	if @ex < 1
	begin
		ALTER TABLE STG_CLAUSE_CODE ADD CLAUSE_TEXT NVARCHAR(MAX);	
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
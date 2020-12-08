/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Dhaivat
       date: 01/31/2020
   versions: 7.10
      issue: 39100
       desc: Add APPLIES_TO_CA_FOLLOWUP column in G_STANDARD_TEXT table.


       
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200131c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.10';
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
	set @ex = dbo.columnExists('G_STANDARD_TEXT', 'APPLIES_TO_CA_FOLLOWUP');
	if @ex < 1
	begin
		ALTER TABLE G_STANDARD_TEXT ADD APPLIES_TO_CA_FOLLOWUP NVARCHAR(1) DEFAULT 'F';	
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

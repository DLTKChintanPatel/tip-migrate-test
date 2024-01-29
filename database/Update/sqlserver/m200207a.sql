/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 02/06/2020
   versions: 10.0.0.10
      issue: 39596
       desc: Added to new fields in G_CONTRACT for showing Date Revised in Project to Plan Approval List
 New Fields: REVISED_BY , DATE_REVISED	
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200207a'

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

	IF COL_LENGTH('G_CONTRACT','REVISED_BY') IS NULL
	 ALTER TABLE G_CONTRACT ADD REVISED_BY nvarchar(8) null;
	IF COL_LENGTH('G_CONTRACT','DATE_REVISED') IS NULL
	ALTER TABLE G_CONTRACT ADD DATE_REVISED datetime null;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

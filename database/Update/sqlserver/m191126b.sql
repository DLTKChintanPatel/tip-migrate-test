/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/26/2019
   versions: 10.0.0.08
      issue: 
       desc: Add Revised by and Date Revised columns into Part Criticality code table
 New Fields: REVISED_BY, DATE_REVISED
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191126b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.08';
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
  IF COL_LENGTH('G_PART_CRITICALITY','REVISED_BY') IS NULL
    ALTER TABLE G_PART_CRITICALITY ADD REVISED_BY nvarchar(8) null;
  IF COL_LENGTH('G_PART_CRITICALITY','DATE_REVISED') IS NULL
    ALTER TABLE G_PART_CRITICALITY ADD DATE_REVISED datetime null;
	
	execute update_end_step @p_update_filename = @filename;
end
go








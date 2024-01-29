/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/21/2019
   versions: 
      issue: TQ-1505
       desc: Change SUBINVENTORY field data type from varchar to nvarchar.
 New Fields:
*/
DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm191121a'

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
    ALTER TABLE STG_LOT_TRANSACTIONS ALTER COLUMN SUBINVENTORY nvarchar(20) NOT NULL;
	execute update_end_step @p_update_filename = @filename;
end
go

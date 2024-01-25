/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/04/2020
   versions: 10.0.0.15
      issue: TWJ-1736
       desc: Add ROUTE_NUMBER in STG_ROUTE_CODE to uniquely identify different records with same part number
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm201104a'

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

    set @res = dbo.columnExists('STG_ROUTE_CODE', 'ROUTE_NUMBER');
    if @res < 1
    begin
        ALTER TABLE STG_ROUTE_CODE ADD ROUTE_NUMBER NUMERIC(10,0) NOT NULL DEFAULT 1;
    end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

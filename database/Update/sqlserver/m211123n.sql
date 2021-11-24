/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: enosis
       date: 11/23/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Adding indexes for FME_RECORD table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211123n'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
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
	
	set @ex = dbo.indexExists('FME_RECORD', 'FME_RECORD002');
	if @ex < 1
	begin
		CREATE INDEX FME_RECORD002 ON FME_RECORD (FME_STATUS, BUSINESS_UNIT);
	end;

    set @ex = dbo.indexExists('FME_RECORD', 'FME_RECORD003');
	if @ex < 1
	begin
		CREATE INDEX FME_RECORD003 ON FME_RECORD (FME_TYPE, BUSINESS_UNIT);
	end;

    set @ex = dbo.indexExists('FME_RECORD', 'FME_RECORD004');
	if @ex < 1
	begin
		CREATE INDEX FME_RECORD004 ON FME_RECORD (FMENUMBER, BUSINESS_UNIT);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
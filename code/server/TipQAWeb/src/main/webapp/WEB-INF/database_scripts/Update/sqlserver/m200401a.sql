/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 04/01/2020
   versions: 10.0.0.11
      issue: 40308
       desc: Add DATE_ASSESSED, NEXT_ASSESSMENT_DATE to STG_PERSONNEL
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200401a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.11';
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
	
	set @ex = dbo.columnExists('STG_PERSONNEL', 'DATE_ASSESSED');
	if @ex < 1
	begin
		ALTER TABLE STG_PERSONNEL ADD DATE_ASSESSED datetime; 
	end;

    set @ex = dbo.columnExists('STG_PERSONNEL', 'NEXT_ASSESSMENT_DATE');
	if @ex < 1
	begin
		ALTER TABLE STG_PERSONNEL ADD NEXT_ASSESSMENT_DATE datetime; 
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

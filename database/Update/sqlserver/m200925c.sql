/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 25/09/2020
   versions: 10.0.0.15
      issue: TWJ-1060
       desc: Add new column DATE_EFFECTIVENESS_DUE,DFLT_EFFECTIVENESS_DAYS,USE_DATE_EFFECTIVENSS_DUE in table CORRECT, CORRECT_HIST, CA_TYPE_EXT, CA_TYPE_EXT_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200925c'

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

	set @ex = dbo.columnExists('CORRECT', 'DATE_EFFECTIVENESS_DUE');
	if @ex < 1
	begin
		ALTER TABLE CORRECT ADD DATE_EFFECTIVENESS_DUE DATETIME;
	end;
	
	set @ex = dbo.columnExists('CORRECT_HIST', 'DATE_EFFECTIVENESS_DUE');
	if @ex < 1
	begin
		ALTER TABLE CORRECT_HIST ADD DATE_EFFECTIVENESS_DUE DATETIME;
	end;
	
	set @ex = dbo.columnExists('CA_TYPE_EXT', 'DFLT_EFFECTIVENESS_DAYS');
	if @ex < 1
	begin
		ALTER TABLE CA_TYPE_EXT ADD DFLT_EFFECTIVENESS_DAYS NUMERIC(10,0);
	end;
	
	set @ex = dbo.columnExists('CA_TYPE_EXT_HIST', 'DFLT_EFFECTIVENESS_DAYS');
	if @ex < 1
	begin
		ALTER TABLE CA_TYPE_EXT_HIST ADD DFLT_EFFECTIVENESS_DAYS NUMERIC(10,0);
	end;
	
	set @ex = dbo.columnExists('CA_TYPE_EXT', 'USE_DATE_EFFECTIVENSS_DUE');
	if @ex < 1
	begin
		ALTER TABLE CA_TYPE_EXT ADD USE_DATE_EFFECTIVENSS_DUE NVARCHAR(1);
	end;
	
	set @ex = dbo.columnExists('CA_TYPE_EXT_HIST', 'USE_DATE_EFFECTIVENSS_DUE');
	if @ex < 1
	begin
		ALTER TABLE CA_TYPE_EXT_HIST ADD USE_DATE_EFFECTIVENSS_DUE NVARCHAR(1);
	end;
	

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

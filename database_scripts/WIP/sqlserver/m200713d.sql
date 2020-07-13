/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/13/2020
   versions: 10.0.0.14
      issue: TWJ-493
       desc: increase field length of IP_INIT_AUTO_LEVEL, IP_DFLT_INSP_LEVEL, SAMP_MTHD_DFLT, INSP_LEVEL_DFLT in IP_SETUP table
       			 and RI_INIT_AUTO_LEVEL, RI_DFLT_INSP_LEVEL, SAMP_MTHD_DFLT, INSP_LEVEL_DFLT in RI_SETUP table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200713d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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

	set @ex = dbo.columnExists('IP_SETUP', 'IP_INIT_AUTO_LEVEL');
  if @ex = 1
  begin
		Alter table IP_SETUP alter column IP_INIT_AUTO_LEVEL nvarchar(20);
	end;


	set @ex = dbo.columnExists('IP_SETUP', 'IP_DFLT_INSP_LEVEL');
  if @ex = 1
  begin
		Alter table IP_SETUP alter column IP_DFLT_INSP_LEVEL nvarchar(20);
	end;


	set @ex = dbo.columnExists('IP_SETUP', 'SAMP_MTHD_DFLT');
  if @ex = 1
  begin
		Alter table IP_SETUP alter column SAMP_MTHD_DFLT nvarchar(20);
	end;


	set @ex = dbo.columnExists('IP_SETUP', 'INSP_LEVEL_DFLT');
  if @ex = 1
  begin
		Alter table IP_SETUP alter column INSP_LEVEL_DFLT nvarchar(20);
	end;


	set @ex = dbo.columnExists('RI_SETUP', 'RI_INIT_AUTO_LEVEL');
  if @ex = 1
  begin
		Alter table RI_SETUP alter column RI_INIT_AUTO_LEVEL nvarchar(20);
	end;


	set @ex = dbo.columnExists('RI_SETUP', 'RI_DFLT_INSP_LEVEL');
  if @ex = 1
  begin
		Alter table RI_SETUP alter column RI_DFLT_INSP_LEVEL nvarchar(20);
	end;


	set @ex = dbo.columnExists('RI_SETUP', 'SAMP_MTHD_DFLT');
  if @ex = 1
  begin
		Alter table RI_SETUP alter column SAMP_MTHD_DFLT nvarchar(20);
	end;


	set @ex = dbo.columnExists('RI_SETUP', 'INSP_LEVEL_DFLT');
  if @ex = 1
  begin
		Alter table RI_SETUP alter column INSP_LEVEL_DFLT nvarchar(20);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
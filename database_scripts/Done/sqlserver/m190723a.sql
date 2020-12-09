/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 07/23/2019
    versions: 7.10.10
      issue: 35312
       desc: Add Setup fields for Criteria importing
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm190723a'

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
	set @ex = dbo.columnExists('IP_SETUP', 'ENABLE_IP_CRITERIA_IMPORT');
	if @ex < 1
	begin
		alter table IP_SETUP add ENABLE_IP_CRITERIA_IMPORT nvarchar(1) default 'F';	
	end;
	
	set @ex = dbo.columnExists('RI_SETUP', 'ENABLE_RI_CRITERIA_IMPORT');
	if @ex < 1
	begin
		alter table RI_SETUP add ENABLE_RI_CRITERIA_IMPORT nvarchar(1) default 'F';	
	end;
	
	set @ex = dbo.columnExists('IP_PWADMIN', 'ALLOW_IP_CRITERIA_IMPORT');
	if @ex < 1
	begin
		alter table IP_PWADMIN add ALLOW_IP_CRITERIA_IMPORT nvarchar(1) default 'F';	
	end;
	
	set @ex = dbo.columnExists('IP_PWADMIN', 'ALLOW_IP_RESULTS_IMPORT');
	if @ex < 1
	begin
		alter table IP_PWADMIN add ALLOW_IP_RESULTS_IMPORT nvarchar(1) default 'F'; 	
	end;
	
	set @ex = dbo.columnExists('RI_PWADMIN', 'ALLOW_RI_CRITERIA_IMPORT');
	if @ex < 1
	begin
		alter table RI_PWADMIN add ALLOW_RI_CRITERIA_IMPORT nvarchar(1) default 'F';	
	end;
	
	set @ex = dbo.columnExists('RI_PWADMIN', 'ALLOW_RI_RESULTS_IMPORT');
	if @ex < 1
	begin
		alter table RI_PWADMIN add ALLOW_RI_RESULTS_IMPORT nvarchar(1) default 'F';	
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
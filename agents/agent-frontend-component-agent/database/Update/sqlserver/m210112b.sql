/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: tab
   date: 01/12/2021
   versions: 10.0.0.15
   issue: TWJ-969
   desc: Change VALIDATE_ALPHANUM_VAL and CONFIGURATION_REPORTABLE
         to be NOT NULL and DEFAULT 'F' for IP_CRITERIA and IP_CRITERIA_HIST table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm210112b'
DECLARE @ex int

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
        
    set @ex = dbo.columnExists('IP_CRITERIA', 'VALIDATE_ALPHANUM_VAL');
	if @ex > 0
	begin
		select @ex = is_nullable
			from sys.columns c
			join sys.tables t
			on t.object_id = c.object_id
			where t.name = 'IP_CRITERIA'
			and c.name = 'VALIDATE_ALPHANUM_VAL';
		if @ex > 0
		begin
			ALTER TABLE IP_CRITERIA ADD CONSTRAINT IP_CRIT_VAL_ALPH_VAL_D DEFAULT 'F' FOR VALIDATE_ALPHANUM_VAL;
		end;
	end;

	set @ex = dbo.columnExists('IP_CRITERIA_HIST', 'VALIDATE_ALPHANUM_VAL');
	if @ex > 0
	begin
		select @ex = is_nullable
			from sys.columns c
			join sys.tables t
			on t.object_id = c.object_id
			where t.name = 'IP_CRITERIA_HIST'
			and c.name = 'VALIDATE_ALPHANUM_VAL';
		if @ex > 0
		begin
			ALTER TABLE IP_CRITERIA_HIST ADD CONSTRAINT IP_CRIT_HIST_VAL_ALPH_VAL_D DEFAULT 'F' FOR VALIDATE_ALPHANUM_VAL;
		end;
	end;

	set @ex = dbo.columnExists('IP_CRITERIA', 'CONFIGURATION_REPORTABLE');
	if @ex > 0
	begin
		select @ex = is_nullable
			from sys.columns c
			join sys.tables t
			on t.object_id = c.object_id
			where t.name = 'IP_CRITERIA'
			and c.name = 'CONFIGURATION_REPORTABLE';
		if @ex > 0
		begin
			ALTER TABLE IP_CRITERIA ADD CONSTRAINT IP_CRIT_CONFIG_REPORT_D DEFAULT 'F' FOR CONFIGURATION_REPORTABLE;
		end;
	end;

	set @ex = dbo.columnExists('IP_CRITERIA_HIST', 'CONFIGURATION_REPORTABLE');
	if @ex > 0
	begin
		select @ex = is_nullable
			from sys.columns c
			join sys.tables t
			on t.object_id = c.object_id
			where t.name = 'IP_CRITERIA_HIST'
			and c.name = 'CONFIGURATION_REPORTABLE';
		if @ex > 0
		begin
			ALTER TABLE IP_CRITERIA_HIST ADD CONSTRAINT IP_CRIT_HIST_CONFIG_REPORT_D DEFAULT 'F' FOR CONFIGURATION_REPORTABLE;
		end;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	execute update_end_step @p_update_filename = @filename;
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm210112br'
DECLARE @ex int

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
    set @ex = dbo.columnExists('IP_CRITERIA', 'VALIDATE_ALPHANUM_VAL');
	if @ex > 0
	begin
		select @ex = is_nullable
			from sys.columns c
			join sys.tables t
			on t.object_id = c.object_id
			where t.name = 'IP_CRITERIA'
			and c.name = 'VALIDATE_ALPHANUM_VAL';
		if @ex > 0
		begin
			UPDATE IP_CRITERIA SET VALIDATE_ALPHANUM_VAL = 'F' WHERE VALIDATE_ALPHANUM_VAL IS NULL;
		end;
	end;
	
    set @ex = dbo.columnExists('IP_CRITERIA_HIST', 'VALIDATE_ALPHANUM_VAL');
	if @ex > 0
	begin
		select @ex = is_nullable
			from sys.columns c
			join sys.tables t
			on t.object_id = c.object_id
			where t.name = 'IP_CRITERIA_HIST'
			and c.name = 'VALIDATE_ALPHANUM_VAL';
		if @ex > 0
		begin
			UPDATE IP_CRITERIA_HIST SET VALIDATE_ALPHANUM_VAL = 'F' WHERE VALIDATE_ALPHANUM_VAL IS NULL;
		end;
	end;

    set @ex = dbo.columnExists('IP_CRITERIA', 'CONFIGURATION_REPORTABLE');
	if @ex > 0
	begin
		select @ex = is_nullable
			from sys.columns c
			join sys.tables t
			on t.object_id = c.object_id
			where t.name = 'IP_CRITERIA'
			and c.name = 'CONFIGURATION_REPORTABLE';
		if @ex > 0
		begin
			UPDATE IP_CRITERIA SET CONFIGURATION_REPORTABLE = 'F' WHERE CONFIGURATION_REPORTABLE IS NULL;
		end;
	end;

    set @ex = dbo.columnExists('IP_CRITERIA_HIST', 'CONFIGURATION_REPORTABLE');
	if @ex > 0
	begin
		select @ex = is_nullable
			from sys.columns c
			join sys.tables t
			on t.object_id = c.object_id
			where t.name = 'IP_CRITERIA_HIST'
			and c.name = 'CONFIGURATION_REPORTABLE';
		if @ex > 0
		begin
			UPDATE IP_CRITERIA_HIST SET CONFIGURATION_REPORTABLE = 'F' WHERE CONFIGURATION_REPORTABLE IS NULL;
		end;
	end;
	
	set @ex = dbo.columnExists('IP_CRITERIA', 'VALIDATE_ALPHANUM_VAL');
	if @ex > 0
	begin
		select @ex = is_nullable
			from sys.columns c
			join sys.tables t
			on t.object_id = c.object_id
			where t.name = 'IP_CRITERIA'
			and c.name = 'VALIDATE_ALPHANUM_VAL';
		if @ex > 0
		begin
			ALTER TABLE IP_CRITERIA ALTER COLUMN VALIDATE_ALPHANUM_VAL NVARCHAR(1) NOT NULL;
		end;
	end;

	set @ex = dbo.columnExists('IP_CRITERIA_HIST', 'VALIDATE_ALPHANUM_VAL');
	if @ex > 0
	begin
		select @ex = is_nullable
			from sys.columns c
			join sys.tables t
			on t.object_id = c.object_id
			where t.name = 'IP_CRITERIA_HIST'
			and c.name = 'VALIDATE_ALPHANUM_VAL';
		if @ex > 0
		begin
			ALTER TABLE IP_CRITERIA_HIST ALTER COLUMN VALIDATE_ALPHANUM_VAL NVARCHAR(1) NOT NULL;
		end;
	end;
	
	set @ex = dbo.columnExists('IP_CRITERIA', 'CONFIGURATION_REPORTABLE');
	if @ex > 0
	begin
		select @ex = is_nullable
			from sys.columns c
			join sys.tables t
			on t.object_id = c.object_id
			where t.name = 'IP_CRITERIA'
			and c.name = 'CONFIGURATION_REPORTABLE';
		if @ex > 0
		begin
			ALTER TABLE IP_CRITERIA ALTER COLUMN CONFIGURATION_REPORTABLE NVARCHAR(1) NOT NULL;
		end;
	end;
	
	set @ex = dbo.columnExists('IP_CRITERIA_HIST', 'CONFIGURATION_REPORTABLE');
	if @ex > 0
	begin
		select @ex = is_nullable
			from sys.columns c
			join sys.tables t
			on t.object_id = c.object_id
			where t.name = 'IP_CRITERIA_HIST'
			and c.name = 'CONFIGURATION_REPORTABLE';
		if @ex > 0
		begin
			ALTER TABLE IP_CRITERIA_HIST ALTER COLUMN CONFIGURATION_REPORTABLE NVARCHAR(1) NOT NULL;
		end;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	execute update_end_step @p_update_filename = @filename;
End;
go
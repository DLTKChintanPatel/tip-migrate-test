/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: TIP
       date: 11/01/2023
   versions: 10.0.0.18
      issue: TFS-1952508
       desc: Add new columns VALIDATE_ASSIGNED_TO_DUE_DATE_WD, VALIDATE_ASSIGNED_TO_DUE_DATE_WCL
			 in NC_TYPE amd NC_TYPE_HIST tables.
			 Add new columns VALIDATE_ASSIGNED_TO_DUE_DATE_WCA, VALIDATE_ASSIGNED_TO_DUE_DATE_WFL
			 in CA_TYPE and CA_TYPE_HIST tables.
			 Add new column VALIDATE_ASSIGNED_TO_DUE_DATE_WP in APQ_TYPE and APQ_TYPE_HIST tables.
			 Add new column VALIDATE_ASSIGNED_TO_DUE_DATE_WP in CM_TYPE and CM_TYPE_HIST tables.
			 Add new columns VALIDATE_ASSIGNED_TO_DUE_DATE_WE, VALIDATE_ASSIGNED_TO_DUE_DATE_WR in DM_TYPE and DM_TYPE_HIST tables.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm231101b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.18';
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

	set @ex = dbo.columnExists('NC_TYPE', 'VALIDATE_ASSIGNED_TO_DUE_DATE_WD');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WD NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

    set @ex = dbo.columnExists('NC_TYPE_HIST', 'VALIDATE_ASSIGNED_TO_DUE_DATE_WD');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_HIST ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WD NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

    set @ex = dbo.columnExists('NC_TYPE', 'VALIDATE_ASSIGNED_TO_DUE_DATE_WCL');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WCL NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;
	
	set @ex = dbo.columnExists('NC_TYPE_HIST', 'VALIDATE_ASSIGNED_TO_DUE_DATE_WCL');
	if @ex < 1
	begin
		ALTER TABLE NC_TYPE_HIST ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WCL NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;
	
	set @ex = dbo.columnExists('CA_TYPE', 'VALIDATE_ASSIGNED_TO_DUE_DATE_WCA');
	if @ex < 1
	begin
		ALTER TABLE CA_TYPE ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WCA NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

	set @ex = dbo.columnExists('CA_TYPE_HIST', 'VALIDATE_ASSIGNED_TO_DUE_DATE_WCA');
	if @ex < 1
	begin
		ALTER TABLE CA_TYPE_HIST ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WCA NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

	set @ex = dbo.columnExists('CA_TYPE', 'VALIDATE_ASSIGNED_TO_DUE_DATE_WFL');
	if @ex < 1
	begin
		ALTER TABLE CA_TYPE ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WFL NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

	set @ex = dbo.columnExists('CA_TYPE_HIST', 'VALIDATE_ASSIGNED_TO_DUE_DATE_WFL');
	if @ex < 1
	begin
		ALTER TABLE CA_TYPE_HIST ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WFL NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;
	
	set @ex = dbo.columnExists('APQ_TYPE', 'VALIDATE_ASSIGNED_TO_DUE_DATE_WP');
	if @ex < 1
	begin
		ALTER TABLE APQ_TYPE ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WP NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

	set @ex = dbo.columnExists('APQ_TYPE_HIST', 'VALIDATE_ASSIGNED_TO_DUE_DATE_WP');
	if @ex < 1
	begin
		ALTER TABLE APQ_TYPE_HIST ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WP NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;
	
	set @ex = dbo.columnExists('CM_TYPE', 'VALIDATE_ASSIGNED_TO_DUE_DATE_WP');
	if @ex < 1
	begin
		ALTER TABLE CM_TYPE ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WP NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

	set @ex = dbo.columnExists('CM_TYPE_HIST', 'VALIDATE_ASSIGNED_TO_DUE_DATE_WP');
	if @ex < 1
	begin
		ALTER TABLE CM_TYPE_HIST ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WP NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;
	
	set @ex = dbo.columnExists('DM_TYPE', 'VALIDATE_ASSIGNED_TO_DUE_DATE_WE');
	if @ex < 1
	begin
		ALTER TABLE DM_TYPE ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WE NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;
	
	set @ex = dbo.columnExists('DM_TYPE_HIST', 'VALIDATE_ASSIGNED_TO_DUE_DATE_WE');
	if @ex < 1
	begin
		ALTER TABLE DM_TYPE_HIST ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WE NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;

	set @ex = dbo.columnExists('DM_TYPE', 'VALIDATE_ASSIGNED_TO_DUE_DATE_WR');
	if @ex < 1
	begin
		ALTER TABLE DM_TYPE ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WR NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;
	
	set @ex = dbo.columnExists('DM_TYPE_HIST', 'VALIDATE_ASSIGNED_TO_DUE_DATE_WR');
	if @ex < 1
	begin
		ALTER TABLE DM_TYPE_HIST ADD VALIDATE_ASSIGNED_TO_DUE_DATE_WR NVARCHAR(1) NOT NULL DEFAULT 'F';
	end;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
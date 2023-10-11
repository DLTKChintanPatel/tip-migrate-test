/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 10/10/2023
   versions: 10.17.1
      issue: 2019372
       desc: Setting default value to 
			 column R_STATUS of G_CLAUSE_CODE table,
			 column R_STATUS of G_COMM_CODE table,
			 column R_STATUS of G_CUSTOMER table,
			 column R_STATUS of G_CUSTOMER_SITE_CONTACTS table,
			 column R_STATUS of G_CUSTOMER_SITES table,
			 column USE_FOR_COMPLAINT_REPORT of G_CUSTOMER_SITES table,
			 column POINTS_TO_PLOT of G_DASHBOARD_CONFIG_WEB table,
			 column POINTS_TO_SAVE of G_DASHBOARD_CONFIG_WEB table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @ConstraintName nvarchar(200)
select @filename = 'm231010g'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.17.1';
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

	-- G_DEPARTMENTS table
    set @cnt = dbo.columnExists('G_DEPARTMENTS', 'R_STATUS');
	if @cnt > 0
	begin
       	if not exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_DEPARTMENTS' and column_name = 'R_STATUS' and column_default is not null)
		begin
			ALTER TABLE G_DEPARTMENTS ADD DEFAULT ('A') FOR R_STATUS;
		end;
	end;

	-- G_CLAUSE_CODE table
	set @cnt = dbo.columnExists('G_CLAUSE_CODE', 'R_STATUS');
	if @cnt > 0
	begin
       	if not exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_CLAUSE_CODE' and column_name = 'R_STATUS' and column_default is not null)
		begin
			ALTER TABLE G_CLAUSE_CODE ADD DEFAULT ('A') FOR R_STATUS;
		end;
	end;

	-- G_COMM_CODE table
	set @cnt = dbo.columnExists('G_COMM_CODE', 'R_STATUS');
	if @cnt > 0
	begin
       	if not exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_COMM_CODE' and column_name = 'R_STATUS' and column_default is not null)
		begin
			ALTER TABLE G_COMM_CODE ADD DEFAULT ('A') FOR R_STATUS;
		end;
	end;

	-- G_CUSTOMER table
	set @cnt = dbo.columnExists('G_CUSTOMER', 'R_STATUS');
	if @cnt > 0
	begin
       	if not exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_CUSTOMER' and column_name = 'R_STATUS' and column_default is not null)
		begin
			ALTER TABLE G_CUSTOMER ADD DEFAULT ('A') FOR R_STATUS;
		end;
	end;


	-- G_CUSTOMER_SITE_CONTACTS table
	set @cnt = dbo.columnExists('G_CUSTOMER_SITE_CONTACTS', 'R_STATUS');
	if @cnt > 0
	begin
       	if not exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_CUSTOMER_SITE_CONTACTS' and column_name = 'R_STATUS' and column_default is not null)
		begin
			ALTER TABLE G_CUSTOMER_SITE_CONTACTS ADD DEFAULT ('A') FOR R_STATUS;
		end;
	end;

	
	-- G_CUSTOMER_SITES table
	set @cnt = dbo.columnExists('G_CUSTOMER_SITES', 'R_STATUS');
	if @cnt > 0
	begin
       	if not exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_CUSTOMER_SITES' and column_name = 'R_STATUS' and column_default is not null)
		begin
			ALTER TABLE G_CUSTOMER_SITES ADD DEFAULT ('A') FOR R_STATUS;
		end;
	end;

	set @cnt = dbo.columnExists('G_CUSTOMER_SITES', 'USE_FOR_COMPLAINT_REPORT');
	if @cnt > 0
	begin
       	if not exists (select * from INFORMATION_SCHEMA.COLUMNS where table_name = 'G_CUSTOMER_SITES' and column_name = 'USE_FOR_COMPLAINT_REPORT' and column_default is not null)
		begin
			ALTER TABLE G_CUSTOMER_SITES ADD DEFAULT ('F') FOR USE_FOR_COMPLAINT_REPORT;
		end;
	end;

	-- G_DASHBOARD_CONFIG_WEB table
	set @cnt = dbo.columnExists('G_DASHBOARD_CONFIG_WEB', 'POINTS_TO_PLOT');
	if @cnt > 0
	begin
		SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('G_DASHBOARD_CONFIG_WEB')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'POINTS_TO_PLOT'
								AND object_id = OBJECT_ID(N'G_DASHBOARD_CONFIG_WEB'));
	
		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE G_DASHBOARD_CONFIG_WEB DROP CONSTRAINT ' + @ConstraintName);
	 
		ALTER TABLE G_DASHBOARD_CONFIG_WEB ADD DEFAULT 100 FOR POINTS_TO_PLOT;
	end

	set @cnt = dbo.columnExists('G_DASHBOARD_CONFIG_WEB', 'POINTS_TO_SAVE');
	if @cnt > 0
	begin
		SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
		WHERE PARENT_OBJECT_ID = OBJECT_ID('G_DASHBOARD_CONFIG_WEB')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
								WHERE NAME = N'POINTS_TO_SAVE'
								AND object_id = OBJECT_ID(N'G_DASHBOARD_CONFIG_WEB'));
	
		IF @ConstraintName IS NOT NULL
			EXEC('ALTER TABLE G_DASHBOARD_CONFIG_WEB DROP CONSTRAINT ' + @ConstraintName);
	 
		ALTER TABLE G_DASHBOARD_CONFIG_WEB ADD DEFAULT 9999 FOR POINTS_TO_SAVE;
	end

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

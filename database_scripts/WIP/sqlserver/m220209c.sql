/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 02/09/2022
   versions: 10.0.0.17
   issue: TWJ-6313
   desc:  Create new table G_PROGRAM_CODE_REL and  G_PROGRAM_CODE_REL_AUDIT if not exists
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220209c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
	set @ex = dbo.tableExists('G_PROGRAM_CODE_REL');
	if @ex < 1
	begin
		CREATE TABLE G_PROGRAM_CODE_REL (
			LOGINID nvarchar(8) NOT NULL,
			PROGRAM_CODE nvarchar(20) NOT NULL,
			RECORD_STATUS nvarchar(10),
			BUSINESS_UNIT nvarchar(3) NOT NULL,
			G_PROGRAM_CODE_REL_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
			WHO_MODIFIED NVARCHAR(8),
			DATE_MODIFIED DATETIME,
            CONSTRAINT G_PROGRAM_CODE_REL_PK PRIMARY KEY (G_PROGRAM_CODE_REL_PK)
		);
	end;
	

	set @ex = dbo.indexExists('G_PROGRAM_CODE_REL', 'G_PROGRAM_CODE_REL001');
	if @ex < 1
	begin
	    CREATE UNIQUE INDEX G_PROGRAM_CODE_REL001 ON G_PROGRAM_CODE_REL (BUSINESS_UNIT, LOGINID, PROGRAM_CODE);
	end;

    set @ex = dbo.indexExists('G_PROGRAM_CODE_REL', 'G_PROGRAM_CODE_REL002');
	if @ex < 1
	begin
	    CREATE INDEX G_PROGRAM_CODE_REL002 ON G_PROGRAM_CODE_REL (BUSINESS_UNIT, LOGINID);
	end;

    set @ex = dbo.indexExists('G_PROGRAM_CODE_REL', 'G_PROGRAM_CODE_REL003');
	if @ex < 1
	begin
	    CREATE INDEX G_PROGRAM_CODE_REL003 ON G_PROGRAM_CODE_REL (BUSINESS_UNIT, PROGRAM_CODE);
	end;





    set @ex = dbo.tableExists('G_PROGRAM_CODE_REL_AUDIT');
	if @ex < 1
	begin
		CREATE TABLE G_PROGRAM_CODE_REL_AUDIT (
			LOGINID nvarchar(8) NOT NULL,
			PROGRAM_CODE nvarchar(20) NOT NULL,
			RECORD_STATUS nvarchar(10),
			BUSINESS_UNIT nvarchar(3) NOT NULL,
			G_PROGRAM_CODE_REL_AUDIT_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
			WHO_MODIFIED NVARCHAR(8),
			DATE_MODIFIED DATETIME,
            CONSTRAINT G_PROGRAM_CODE_REL_AUDIT_PK PRIMARY KEY (G_PROGRAM_CODE_REL_AUDIT_PK)
		);
	end;
	

	set @ex = dbo.indexExists('G_PROGRAM_CODE_REL_AUDIT', 'G_PROGRAM_CODE_REL_AUDIT001');
	if @ex < 1
	begin
	    CREATE UNIQUE INDEX G_PROGRAM_CODE_REL_AUDIT001 ON G_PROGRAM_CODE_REL_AUDIT (BUSINESS_UNIT, LOGINID, PROGRAM_CODE);
	end;

    set @ex = dbo.indexExists('G_PROGRAM_CODE_REL_AUDIT', 'G_PROGRAM_CODE_REL_AUDIT002');
	if @ex < 1
	begin
	    CREATE INDEX G_PROGRAM_CODE_REL_AUDIT002 ON G_PROGRAM_CODE_REL_AUDIT (BUSINESS_UNIT, LOGINID);
	end;

    set @ex = dbo.indexExists('G_PROGRAM_CODE_REL_AUDIT', 'G_PROGRAM_CODE_REL_AUDIT003');
	if @ex < 1
	begin
	    CREATE INDEX G_PROGRAM_CODE_REL_AUDIT003 ON G_PROGRAM_CODE_REL_AUDIT (BUSINESS_UNIT, PROGRAM_CODE);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
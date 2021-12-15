/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/15/2021
   versions: 10.0.0.16
      issue: TWJ-2109
       desc: set Not Null and default value for CONTRACT_VALIDATE, CUSTOMER_NUMBER_VALIDATE, PN_VALIDATE, PROGRAM_VALIDATE, PROJECT_VALIDATE, 
             SN_VALIDATE, USE_EMAIL_FOR_RSK, USE_RSK_TO_STD_TEXT columns in RSK_TYPE, RSK_TYPE_HIST table
*/

DECLARE @filename varchar(10)
select @filename = 'm211215e'
DECLARE @res int

DECLARE @ex int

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
	
    -- CONTRACT_VALIDATE
    set @ex = dbo.columnExists('RSK_TYPE', 'CONTRACT_VALIDATE');
	if @ex > 0
	begin
		UPDATE RSK_TYPE SET CONTRACT_VALIDATE = 'O' WHERE CONTRACT_VALIDATE IS NULL;
		ALTER TABLE RSK_TYPE ALTER COLUMN CONTRACT_VALIDATE NVARCHAR(1) NOT NULL;
	end;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RSK_TYPE'
		AND column_name = 'CONTRACT_VALIDATE' AND column_default is NULL)
		ALTER TABLE RSK_TYPE ADD DEFAULT 'O' FOR CONTRACT_VALIDATE;


	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'CONTRACT_VALIDATE');
	if @ex > 0
	begin
		UPDATE RSK_TYPE_HIST SET CONTRACT_VALIDATE = 'O' WHERE CONTRACT_VALIDATE IS NULL;
		ALTER TABLE RSK_TYPE_HIST ALTER COLUMN CONTRACT_VALIDATE NVARCHAR(1) NOT NULL;
	end;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RSK_TYPE_HIST'
		AND column_name = 'CONTRACT_VALIDATE' AND column_default is NULL)
		ALTER TABLE RSK_TYPE_HIST ADD DEFAULT 'O' FOR CONTRACT_VALIDATE;
	

    -- CUSTOMER_NUMBER_VALIDATE
    set @ex = dbo.columnExists('RSK_TYPE', 'CUSTOMER_NUMBER_VALIDATE');
	if @ex > 0
	begin
		UPDATE RSK_TYPE SET CUSTOMER_NUMBER_VALIDATE = 'O' WHERE CUSTOMER_NUMBER_VALIDATE IS NULL;
		ALTER TABLE RSK_TYPE ALTER COLUMN CUSTOMER_NUMBER_VALIDATE NVARCHAR(1) NOT NULL;
	end;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RSK_TYPE'
		AND column_name = 'CUSTOMER_NUMBER_VALIDATE' AND column_default is NULL)
		ALTER TABLE RSK_TYPE ADD DEFAULT 'O' FOR CUSTOMER_NUMBER_VALIDATE;


	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'CUSTOMER_NUMBER_VALIDATE');
	if @ex > 0
	begin
		UPDATE RSK_TYPE_HIST SET CUSTOMER_NUMBER_VALIDATE = 'O' WHERE CUSTOMER_NUMBER_VALIDATE IS NULL;
		ALTER TABLE RSK_TYPE_HIST ALTER COLUMN CUSTOMER_NUMBER_VALIDATE NVARCHAR(1) NOT NULL;
	end;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RSK_TYPE_HIST'
		AND column_name = 'CUSTOMER_NUMBER_VALIDATE' AND column_default is NULL)
		ALTER TABLE RSK_TYPE_HIST ADD DEFAULT 'O' FOR CUSTOMER_NUMBER_VALIDATE;



    -- PN_VALIDATE
    set @ex = dbo.columnExists('RSK_TYPE', 'PN_VALIDATE');
	if @ex > 0
	begin
		UPDATE RSK_TYPE SET PN_VALIDATE = 'O' WHERE PN_VALIDATE IS NULL;
		ALTER TABLE RSK_TYPE ALTER COLUMN PN_VALIDATE NVARCHAR(1) NOT NULL;
	end;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RSK_TYPE'
		AND column_name = 'PN_VALIDATE' AND column_default is NULL)
		ALTER TABLE RSK_TYPE ADD DEFAULT 'O' FOR PN_VALIDATE;


	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'PN_VALIDATE');
	if @ex > 0
	begin
		UPDATE RSK_TYPE_HIST SET PN_VALIDATE = 'O' WHERE PN_VALIDATE IS NULL;
		ALTER TABLE RSK_TYPE_HIST ALTER COLUMN PN_VALIDATE NVARCHAR(1) NOT NULL;
	end;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RSK_TYPE_HIST'
		AND column_name = 'PN_VALIDATE' AND column_default is NULL)
		ALTER TABLE RSK_TYPE_HIST ADD DEFAULT 'O' FOR PN_VALIDATE;


    -- PROGRAM_VALIDATE
    set @ex = dbo.columnExists('RSK_TYPE', 'PROGRAM_VALIDATE');
	if @ex > 0
	begin
		UPDATE RSK_TYPE SET PROGRAM_VALIDATE = 'O' WHERE PROGRAM_VALIDATE IS NULL;
		ALTER TABLE RSK_TYPE ALTER COLUMN PROGRAM_VALIDATE NVARCHAR(1) NOT NULL;
	end;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RSK_TYPE'
		AND column_name = 'PROGRAM_VALIDATE' AND column_default is NULL)
		ALTER TABLE RSK_TYPE ADD DEFAULT 'O' FOR PROGRAM_VALIDATE;


	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'PROGRAM_VALIDATE');
	if @ex > 0
	begin
		UPDATE RSK_TYPE_HIST SET PROGRAM_VALIDATE = 'O' WHERE PROGRAM_VALIDATE IS NULL;
		ALTER TABLE RSK_TYPE_HIST ALTER COLUMN PROGRAM_VALIDATE NVARCHAR(1) NOT NULL;
	end;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RSK_TYPE_HIST'
		AND column_name = 'PROGRAM_VALIDATE' AND column_default is NULL)
		ALTER TABLE RSK_TYPE_HIST ADD DEFAULT 'O' FOR PROGRAM_VALIDATE;



    -- PROJECT_VALIDATE
    set @ex = dbo.columnExists('RSK_TYPE', 'PROJECT_VALIDATE');
	if @ex > 0
	begin
		UPDATE RSK_TYPE SET PROJECT_VALIDATE = 'O' WHERE PROJECT_VALIDATE IS NULL;
		ALTER TABLE RSK_TYPE ALTER COLUMN PROJECT_VALIDATE NVARCHAR(1) NOT NULL;
	end;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RSK_TYPE'
		AND column_name = 'PROJECT_VALIDATE' AND column_default is NULL)
		ALTER TABLE RSK_TYPE ADD DEFAULT 'O' FOR PROJECT_VALIDATE;


	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'PROJECT_VALIDATE');
	if @ex > 0
	begin
		UPDATE RSK_TYPE_HIST SET PROJECT_VALIDATE = 'O' WHERE PROJECT_VALIDATE IS NULL;
		ALTER TABLE RSK_TYPE_HIST ALTER COLUMN PROJECT_VALIDATE NVARCHAR(1) NOT NULL;
	end;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RSK_TYPE_HIST'
		AND column_name = 'PROJECT_VALIDATE' AND column_default is NULL)
		ALTER TABLE RSK_TYPE_HIST ADD DEFAULT 'O' FOR PROJECT_VALIDATE;



    -- SN_VALIDATE
    set @ex = dbo.columnExists('RSK_TYPE', 'SN_VALIDATE');
	if @ex > 0
	begin
		UPDATE RSK_TYPE SET SN_VALIDATE = 'O' WHERE SN_VALIDATE IS NULL;
		ALTER TABLE RSK_TYPE ALTER COLUMN SN_VALIDATE NVARCHAR(1) NOT NULL;
	end;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RSK_TYPE'
		AND column_name = 'SN_VALIDATE' AND column_default is NULL)
		ALTER TABLE RSK_TYPE ADD DEFAULT 'O' FOR SN_VALIDATE;


	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'SN_VALIDATE');
	if @ex > 0
	begin
		UPDATE RSK_TYPE_HIST SET SN_VALIDATE = 'O' WHERE SN_VALIDATE IS NULL;
		ALTER TABLE RSK_TYPE_HIST ALTER COLUMN SN_VALIDATE NVARCHAR(1) NOT NULL;
	end;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RSK_TYPE_HIST'
		AND column_name = 'SN_VALIDATE' AND column_default is NULL)
		ALTER TABLE RSK_TYPE_HIST ADD DEFAULT 'O' FOR SN_VALIDATE;



    -- USE_EMAIL_FOR_RSK
    set @ex = dbo.columnExists('RSK_TYPE', 'USE_EMAIL_FOR_RSK');
	if @ex > 0
	begin
		UPDATE RSK_TYPE SET USE_EMAIL_FOR_RSK = 'F' WHERE USE_EMAIL_FOR_RSK IS NULL;
		ALTER TABLE RSK_TYPE ALTER COLUMN USE_EMAIL_FOR_RSK NVARCHAR(1) NOT NULL;
	end;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RSK_TYPE'
		AND column_name = 'USE_EMAIL_FOR_RSK' AND column_default is NULL)
		ALTER TABLE RSK_TYPE ADD DEFAULT 'F' FOR USE_EMAIL_FOR_RSK;


	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'USE_EMAIL_FOR_RSK');
	if @ex > 0
	begin
		UPDATE RSK_TYPE_HIST SET USE_EMAIL_FOR_RSK = 'F' WHERE USE_EMAIL_FOR_RSK IS NULL;
		ALTER TABLE RSK_TYPE_HIST ALTER COLUMN USE_EMAIL_FOR_RSK NVARCHAR(1) NOT NULL;
	end;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RSK_TYPE_HIST'
		AND column_name = 'USE_EMAIL_FOR_RSK' AND column_default is NULL)
		ALTER TABLE RSK_TYPE_HIST ADD DEFAULT 'F' FOR USE_EMAIL_FOR_RSK;


    -- USE_RSK_TO_STD_TEXT
	set @ex = dbo.columnExists('RSK_TYPE', 'USE_RSK_TO_STD_TEXT');
	if @ex > 0
	begin
		UPDATE RSK_TYPE SET USE_RSK_TO_STD_TEXT = 'M' WHERE USE_RSK_TO_STD_TEXT IS NULL;
		ALTER TABLE RSK_TYPE ALTER COLUMN USE_RSK_TO_STD_TEXT NVARCHAR(1) NOT NULL;
	end;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RSK_TYPE'
		AND column_name = 'USE_RSK_TO_STD_TEXT' AND column_default is NULL)
		ALTER TABLE RSK_TYPE ADD DEFAULT 'M' FOR USE_RSK_TO_STD_TEXT;


	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'USE_RSK_TO_STD_TEXT');
	if @ex > 0
	begin
		UPDATE RSK_TYPE_HIST SET USE_RSK_TO_STD_TEXT = 'M' WHERE USE_RSK_TO_STD_TEXT IS NULL;
		ALTER TABLE RSK_TYPE_HIST ALTER COLUMN USE_RSK_TO_STD_TEXT NVARCHAR(1) NOT NULL;
	end;
	IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RSK_TYPE_HIST'
		AND column_name = 'USE_RSK_TO_STD_TEXT' AND column_default is NULL)
		ALTER TABLE RSK_TYPE_HIST ADD DEFAULT 'M' FOR USE_RSK_TO_STD_TEXT;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
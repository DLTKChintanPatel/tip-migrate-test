/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 11/05/2024
   versions: 10.19
   issue: 2265826
   desc: Add column CUSTOMER_NAME_VALIDATE to AM_TYPE table and columns CUSTOMER_NAME_VALIDATE, LOCK_CUSTOMER_NAME to APQ_TYPE, APQ_TYPE_HIST, 
         CA_TYPE, CA_TYPE_HIST, CM_TYPE, CM_TYPE_HIST, FME_TYPE, FME_TYPE_HIST, NC_TYPE, NC_TYPE_HIST, RSK_TYPE, RSK_TYPE_HIST tables.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm241105a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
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

    -- AM --
	set @ex = dbo.columnExists('AM_TYPE', 'CUSTOMER_NAME_VALIDATE');
	if @ex < 1
	begin
	  ALTER TABLE AM_TYPE ADD CUSTOMER_NAME_VALIDATE nvarchar(1) DEFAULT ('O') NOT NULL;
	end;

    -- APQ --
    set @ex = dbo.columnExists('APQ_TYPE', 'CUSTOMER_NAME_VALIDATE');
	if @ex < 1
	begin
	  ALTER TABLE APQ_TYPE ADD CUSTOMER_NAME_VALIDATE nvarchar(1) DEFAULT ('O') NOT NULL;
	end;

    set @ex = dbo.columnExists('APQ_TYPE', 'LOCK_CUSTOMER_NAME');
	if @ex < 1
	begin
	  ALTER TABLE APQ_TYPE ADD LOCK_CUSTOMER_NAME nvarchar(1) DEFAULT ('F') NOT NULL;
	end;

	set @ex = dbo.columnExists('APQ_TYPE_HIST', 'CUSTOMER_NAME_VALIDATE');
	if @ex < 1
	begin
	  ALTER TABLE APQ_TYPE_HIST ADD CUSTOMER_NAME_VALIDATE nvarchar(1) DEFAULT ('O') NOT NULL;
	end;

    set @ex = dbo.columnExists('APQ_TYPE_HIST', 'LOCK_CUSTOMER_NAME');
	if @ex < 1
	begin
	  ALTER TABLE APQ_TYPE_HIST ADD LOCK_CUSTOMER_NAME nvarchar(1) DEFAULT ('F') NOT NULL;
	end;


    -- CA --
    set @ex = dbo.columnExists('CA_TYPE', 'CUSTOMER_NAME_VALIDATE');
	if @ex < 1
	begin
	  ALTER TABLE CA_TYPE ADD CUSTOMER_NAME_VALIDATE nvarchar(1) DEFAULT ('O') NOT NULL;
	end;

    set @ex = dbo.columnExists('CA_TYPE', 'LOCK_CUSTOMER_NAME');
	if @ex < 1
	begin
	  ALTER TABLE CA_TYPE ADD LOCK_CUSTOMER_NAME nvarchar(1) DEFAULT ('F') NOT NULL;
	end;

	set @ex = dbo.columnExists('CA_TYPE_HIST', 'CUSTOMER_NAME_VALIDATE');
	if @ex < 1
	begin
	  ALTER TABLE CA_TYPE_HIST ADD CUSTOMER_NAME_VALIDATE nvarchar(1) DEFAULT ('O') NOT NULL;
	end;

    set @ex = dbo.columnExists('CA_TYPE_HIST', 'LOCK_CUSTOMER_NAME');
	if @ex < 1
	begin
	  ALTER TABLE CA_TYPE_HIST ADD LOCK_CUSTOMER_NAME nvarchar(1) DEFAULT ('F') NOT NULL;
	end;


    -- CM --
    set @ex = dbo.columnExists('CM_TYPE', 'CUSTOMER_NAME_VALIDATE');
	if @ex < 1
	begin
	  ALTER TABLE CM_TYPE ADD CUSTOMER_NAME_VALIDATE nvarchar(1) DEFAULT ('O') NOT NULL;
	end;

    set @ex = dbo.columnExists('CM_TYPE', 'LOCK_CUSTOMER_NAME');
	if @ex < 1
	begin
	  ALTER TABLE CM_TYPE ADD LOCK_CUSTOMER_NAME nvarchar(1) DEFAULT ('F') NOT NULL;
	end;

	set @ex = dbo.columnExists('CM_TYPE_HIST', 'CUSTOMER_NAME_VALIDATE');
	if @ex < 1
	begin
	  ALTER TABLE CM_TYPE_HIST ADD CUSTOMER_NAME_VALIDATE nvarchar(1) DEFAULT ('O') NOT NULL;
	end;

    set @ex = dbo.columnExists('CM_TYPE_HIST', 'LOCK_CUSTOMER_NAME');
	if @ex < 1
	begin
	  ALTER TABLE CM_TYPE_HIST ADD LOCK_CUSTOMER_NAME nvarchar(1) DEFAULT ('F') NOT NULL;
	end;


    -- FME --
    set @ex = dbo.columnExists('FME_TYPE', 'CUSTOMER_NAME_VALIDATE');
	if @ex < 1
	begin
	  ALTER TABLE FME_TYPE ADD CUSTOMER_NAME_VALIDATE nvarchar(1) DEFAULT ('O') NOT NULL;
	end;

    set @ex = dbo.columnExists('FME_TYPE', 'LOCK_CUSTOMER_NAME');
	if @ex < 1
	begin
	  ALTER TABLE FME_TYPE ADD LOCK_CUSTOMER_NAME nvarchar(1) DEFAULT ('F') NOT NULL;
	end;

	set @ex = dbo.columnExists('FME_TYPE_HIST', 'CUSTOMER_NAME_VALIDATE');
	if @ex < 1
	begin
	  ALTER TABLE FME_TYPE_HIST ADD CUSTOMER_NAME_VALIDATE nvarchar(1) DEFAULT ('O') NOT NULL;
	end;

    set @ex = dbo.columnExists('FME_TYPE_HIST', 'LOCK_CUSTOMER_NAME');
	if @ex < 1
	begin
	  ALTER TABLE FME_TYPE_HIST ADD LOCK_CUSTOMER_NAME nvarchar(1) DEFAULT ('F') NOT NULL;
	end;


    -- NC --
    set @ex = dbo.columnExists('NC_TYPE', 'CUSTOMER_NAME_VALIDATE');
	if @ex < 1
	begin
	  ALTER TABLE NC_TYPE ADD CUSTOMER_NAME_VALIDATE nvarchar(1) DEFAULT ('O') NOT NULL;
	end;

    set @ex = dbo.columnExists('NC_TYPE', 'LOCK_CUSTOMER_NAME');
	if @ex < 1
	begin
	  ALTER TABLE NC_TYPE ADD LOCK_CUSTOMER_NAME nvarchar(1) DEFAULT ('F') NOT NULL;
	end;

	set @ex = dbo.columnExists('NC_TYPE_HIST', 'CUSTOMER_NAME_VALIDATE');
	if @ex < 1
	begin
	  ALTER TABLE NC_TYPE_HIST ADD CUSTOMER_NAME_VALIDATE nvarchar(1) DEFAULT ('O') NOT NULL;
	end;

    set @ex = dbo.columnExists('NC_TYPE_HIST', 'LOCK_CUSTOMER_NAME');
	if @ex < 1
	begin
	  ALTER TABLE NC_TYPE_HIST ADD LOCK_CUSTOMER_NAME nvarchar(1) DEFAULT ('F') NOT NULL;
	end;


    -- RSK --
    set @ex = dbo.columnExists('RSK_TYPE', 'CUSTOMER_NAME_VALIDATE');
	if @ex < 1
	begin
	  ALTER TABLE RSK_TYPE ADD CUSTOMER_NAME_VALIDATE nvarchar(1) DEFAULT ('O') NOT NULL;
	end;

    set @ex = dbo.columnExists('RSK_TYPE', 'LOCK_CUSTOMER_NAME');
	if @ex < 1
	begin
	  ALTER TABLE RSK_TYPE ADD LOCK_CUSTOMER_NAME nvarchar(1) DEFAULT ('F') NOT NULL;
	end;

	set @ex = dbo.columnExists('RSK_TYPE_HIST', 'CUSTOMER_NAME_VALIDATE');
	if @ex < 1
	begin
	  ALTER TABLE RSK_TYPE_HIST ADD CUSTOMER_NAME_VALIDATE nvarchar(1) DEFAULT ('O') NOT NULL;
	end;

    set @ex = dbo.columnExists('RSK_TYPE_HIST', 'LOCK_CUSTOMER_NAME');
	if @ex < 1
	begin
	  ALTER TABLE RSK_TYPE_HIST ADD LOCK_CUSTOMER_NAME nvarchar(1) DEFAULT ('F') NOT NULL;
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

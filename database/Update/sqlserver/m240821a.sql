/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: TIP Dev Team - Nikita Patel
       date: 08/21/2024
   versions: 10.19.0
      issue: 2134244
       desc: Setting CUSTOMER_STATE size to 60 characters for CH_IDENTIFICATION and CH_IDENTIFICATION_AUDIT table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @dupKey int
SELECT @filename = 'm240821a'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
IF @res = 1
BEGIN
	PRINT 'skipped ' + @filename 
	RETURN
END
ELSE
BEGIN
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------

   	SET @cnt = dbo.columnExists('CH_IDENTIFICATION', 'CUSTOMER_STATE');
	IF @cnt > 0
	BEGIN
		ALTER TABLE CH_IDENTIFICATION ALTER COLUMN CUSTOMER_STATE nvarchar(60) NOT NULL;
	END;
    
	SET @cnt = dbo.columnExists('CH_IDENTIFICATION_AUDIT', 'CUSTOMER_STATE');
	IF @cnt > 0
	BEGIN
		ALTER TABLE CH_IDENTIFICATION_AUDIT ALTER COLUMN CUSTOMER_STATE nvarchar(60) NOT NULL;
	END;
   
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	execute update_end_step @p_update_filename = @filename;
END
GO
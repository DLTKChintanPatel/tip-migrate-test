/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 07/18/2024
   versions: 10.19
      issue: 2179254
       desc: add new column CREATE_OUTBOUND_HOST_ROUTING_RECORDS in G_BUSINESS_UNIT table as not nullable, with default 'F'
       		 add new column ALLOW_MANAGE_HOST_ROUTING in MD_PWADMIN table as not nullable, with default 'F'
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
SELECT @filename = 'm240718a'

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
		-- add new column CREATE_OUTBOUND_HOST_ROUTING_RECORDS in G_BUSINESS_UNIT table as not nullable, with default 'F'
		SET @cnt = dbo.columnExists('G_BUSINESS_UNIT', 'CREATE_OUTBOUND_HOST_ROUTING_RECORDS');
		IF @cnt < 1
			BEGIN
				ALTER TABLE G_BUSINESS_UNIT ADD CREATE_OUTBOUND_HOST_ROUTING_RECORDS NVARCHAR(1) DEFAULT 'F' WITH VALUES NOT NULL;
			END;
		
		-- add new column ALLOW_MANAGE_HOST_ROUTING in MD_PWADMIN table as not nullable, with default 'F'
		SET @cnt = dbo.columnExists('MD_PWADMIN', 'ALLOW_MANAGE_HOST_ROUTING');
		IF @cnt < 1
			BEGIN
				ALTER TABLE MD_PWADMIN ADD ALLOW_MANAGE_HOST_ROUTING NVARCHAR(1) DEFAULT 'F' WITH VALUES NOT NULL;
			END;
		
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
		execute update_end_step @p_update_filename = @filename;
	END
GO
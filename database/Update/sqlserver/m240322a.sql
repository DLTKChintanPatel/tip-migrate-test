/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 03/22/2024
   versions: 10.19.1
      issue: 2105574
       desc: Add new column (DFLT_CUSTOMER_REPORTABLE_VAL) in Table: NC_TYPE
       		 Remove DEFAULLT constraint from NCLINE_D(CUSTOMER_REPORTABLE)
       		 Remove DEFAULLT constraint from NCLINE_D_HIST(CUSTOMER_REPORTABLE)
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @ConstraintName varchar(1000)
SELECT @filename = 'm240322a'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19.1';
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
		
		SET @cnt = dbo.columnExists('NC_TYPE', 'DFLT_CUSTOMER_REPORTABLE_VAL');
		IF @cnt < 1
			BEGIN
				ALTER TABLE NC_TYPE ADD DFLT_CUSTOMER_REPORTABLE_VAL  NVARCHAR(1) DEFAULT 'T' WITH VALUES NOT NULL;
				-- making this column not null since CUSTOMER_REPORTABLE in NCLINE_D is now dependant on it
			END;
		
		SET @cnt = dbo.columnExists('NCLINE_D', 'CUSTOMER_REPORTABLE');
		IF @cnt > 0
			BEGIN
				SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
				WHERE PARENT_OBJECT_ID = OBJECT_ID('NCLINE_D') AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns WHERE NAME = N'CUSTOMER_REPORTABLE' AND object_id = OBJECT_ID(N'NCLINE_D'));
				IF @ConstraintName IS NOT NULL
					EXEC('ALTER TABLE NCLINE_D DROP CONSTRAINT ' + @ConstraintName);
			END;
		
		SET @cnt = dbo.columnExists('NCLINE_D_HIST', 'CUSTOMER_REPORTABLE');
		IF @cnt > 0
			BEGIN
				SELECT @ConstraintName = Name FROM SYS.DEFAULT_CONSTRAINTS
				WHERE PARENT_OBJECT_ID = OBJECT_ID('NCLINE_D_HIST') AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns WHERE NAME = N'CUSTOMER_REPORTABLE' AND object_id = OBJECT_ID(N'NCLINE_D_HIST'));
				IF @ConstraintName IS NOT NULL
					EXEC('ALTER TABLE NCLINE_D_HIST DROP CONSTRAINT ' + @ConstraintName);
			END;
		
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
	--	execute update_end_step @p_update_filename = @filename;
	END
--GO
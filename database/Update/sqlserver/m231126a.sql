/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 11/26/2023
   versions: 10.18
      issue: 2006380
       desc: Add menu item access record for "DM -> Document Management -> Where Used" tab and Create DM_WHERE_USED table.
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @cnt int;
DECLARE @ex int;
DECLARE @dupKey int;

SELECT @filename = 'm231126a';
EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
IF @res = 1
BEGIN
	PRINT 'skipped ' + @filename;
	RETURN;
END;

ELSE
BEGIN
	PRINT 'execute ' + @filename;
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	
	SELECT @cnt = COUNT(*) FROM AC_MENU_WEB WHERE MENU_ID = 1164;
	IF @cnt < 1
    BEGIN
        INSERT INTO AC_MENU_WEB (MENU_ID, MODULE_TYPE, MODULE_SEQ, PARENT_MENU_ID, MENU_TYPE, MENU_ITEM, MENU_ITEM_DESC)
       	VALUES (1164, 'DM', 27, 659, 'T', 'tsWhereUsed', 'WHERE_USED');
    END;
	
	SET @ex = dbo.tableExists('DM_WHERE_USED');
	IF @ex < 1
	BEGIN
		CREATE TABLE DM_WHERE_USED (
			DM_WHERE_USED_PK NUMERIC(10, 0) IDENTITY(1, 1) NOT NULL,
			DMSN NUMERIC(10,0) NOT NULL,
			ATTACHMENT_GRP NUMERIC(10,0) NOT NULL,
			AT_SN NUMERIC(10,0) NOT NULL,
			MODULE_CODE NVARCHAR(4) NOT NULL,
			DATE_REVISED DATETIME NOT NULL,
			REVISED_BY NVARCHAR(8) NOT NULL,
			PLAN_NUMBER NVARCHAR(50),
			PLAN_REVISION NVARCHAR(20),
			OPERATION_CODE NVARCHAR(15),
			LINKED NVARCHAR(1) NOT NULL,
			ACTIVE NVARCHAR(1) NOT NULL,
			BUSINESS_UNIT NVARCHAR(3) NOT NULL,
			R_STATUS NVARCHAR(1) NOT NULL,
			CONSTRAINT DM_WHERE_USED_PK PRIMARY KEY (DM_WHERE_USED_PK)
		);
	END;

	SET @ex = dbo.indexExists('DM_WHERE_USED', 'DM_WHERE_USED001');
	IF @ex < 1
	BEGIN
		SELECT @dupKey = COUNT(*)
		FROM (
		SELECT COUNT(*) as counts FROM DM_WHERE_USED  GROUP BY AT_SN, MODULE_CODE, BUSINESS_UNIT
		) AS record_counts
		WHERE record_counts.counts > 1;
		IF @dupKey > 0
			begin
				THROW 50001, 'Cannot CREATE UNIQUE INDEX. DM_WHERE_USED table has multiple records for AT_SN, MODULE_CODE, BUSINESS_UNIT combination. This cannot be corrected by the script and need user intervention to manually correct.', 1;
			end;
	    CREATE UNIQUE INDEX DM_WHERE_USED001 ON DM_WHERE_USED (AT_SN, MODULE_CODE, BUSINESS_UNIT);
	END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO

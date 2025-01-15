
/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: ENOSIS
   date: 01/15/2025
   versions: 10.19
   issue: 2289518
   desc: Add SFE_TOOL_USAGE table.
*/

DECLARE 
    @filename varchar(10),
    @res int,
    @ex int;
SELECT @filename = 'm250115a';

EXEC @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
IF @res = 1
BEGIN
    PRINT 'skipped ' + @filename;
    RETURN;
END
ELSE
BEGIN
    PRINT 'execute ' + @filename;
    SET @ex = dbo.tableExists('SFE_TOOL_USAGE');
    IF @ex < 1
    BEGIN
        CREATE TABLE SFE_TOOL_USAGE (
            GT_USAGE_SN numeric(10,0) NOT NULL,
            MODULE_SN numeric(10,0) NOT NULL,
            MODULE nvarchar(3) NOT NULL,
            TOOL_NUM nvarchar(32) NOT NULL,
            PART_NUMBER nvarchar(50) NULL,
            BUSINESS_UNIT nvarchar(3) NOT NULL,
            WORK_ORDER nvarchar(50) NULL,
            OPERATION_CODE nvarchar(15) NULL,
            STEP_ORDER numeric(10,0) NULL,
            STEP_ORDER_SUB numeric(10,0) NULL,
            WHO_MODIFIED nvarchar(8) NULL,
            DATE_MODIFIED datetime NULL,
            SFE_TOOL_USAGE_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
            CONSTRAINT SFE_TOOL_USAGE_PK PRIMARY KEY (SFE_TOOL_USAGE_PK)
        );
    END;
    SET @ex = dbo.indexExists('SFE_TOOL_USAGE', 'SFE_TOOL_USAGE001');
    IF @ex < 1
    BEGIN
        CREATE UNIQUE INDEX SFE_TOOL_USAGE001 ON SFE_TOOL_USAGE (GT_USAGE_SN ASC, BUSINESS_UNIT ASC);
    END;

    SET @ex = dbo.indexExists('SFE_TOOL_USAGE', 'SFE_TOOL_USAGE002');
    IF @ex < 1
    BEGIN
        CREATE INDEX SFE_TOOL_USAGE002 ON SFE_TOOL_USAGE (  MODULE ASC  , MODULE_SN ASC  , TOOL_NUM ASC  , BUSINESS_UNIT ASC  );  
    END;

    SET @ex = dbo.indexExists('SFE_TOOL_USAGE', 'SFE_TOOL_USAGE003');
    IF @ex < 1
    BEGIN
        CREATE INDEX SFE_TOOL_USAGE003 ON SFE_TOOL_USAGE (  BUSINESS_UNIT ASC  , TOOL_NUM ASC  , OPERATION_CODE ASC  , STEP_ORDER ASC  , STEP_ORDER_SUB ASC  );
    END;

    execute update_end_step @p_update_filename = @filename;
END;
go
/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Sandesh Jadhav
   date: 11/10/2025
   versions: 10.20
   issue: TFS-2093935-JMW-0007.13
   desc: Create G_HOST_ROUTE_CODE outbound table for Host Managed Routing integration
         This table stores routing header records that need to be sent to the host ERP system.
         TRANSTAT values: A=Add/Insert, U=Update, D=Delete, E=Error, C=Complete
*/

DECLARE
    @filename varchar(10),
    @res int,
    @ex int;

SELECT @filename = 'm251110a';

EXEC @res = update_begin_step @p_update_filename = @filename, @p_version = '10.20';
IF @res = 1
BEGIN
    PRINT 'skipped ' + @filename;
    RETURN;
END
ELSE
BEGIN
    PRINT 'execute ' + @filename;

    -- TFS-2093935-JMW-0007.13: Create G_HOST_ROUTE_CODE outbound table
    SET @ex = dbo.tableExists('G_HOST_ROUTE_CODE');
    IF @ex < 1
    BEGIN
        CREATE TABLE G_HOST_ROUTE_CODE (
            G_HOST_ROUTE_CODE_PK NUMERIC(9,0) IDENTITY(1,1) NOT NULL,
            ROUTE_CODE NVARCHAR(50) NOT NULL,
            ROUTE_DESC NVARCHAR(60),
            AUDIT_TRAIL_REVISION NUMERIC(10,0),
            R_STATUS NVARCHAR(1),
            WHO_MODIFIED NVARCHAR(8),
            DATE_MODIFIED DATETIME,
            BUSINESS_UNIT NVARCHAR(3) NOT NULL,
            LINE_NUMBER NUMERIC(10,0),
            ORIG_ROUTE_CODE NVARCHAR(50),
            WORK_ORDER NVARCHAR(50),
            ROUTING_REVISION NVARCHAR(20),
            SUPERSEDE_PREV NVARCHAR(1),
            HOST_MRP_TYPE NVARCHAR(12),
            HOST_ORGANIZATION NVARCHAR(10),
            HOST_LAST_IMPORT_DATE DATETIME,
            ROUTE_TYPE NVARCHAR(1),
            ROUTE_RELEASED NVARCHAR(1),
            ROUTE_NUMBER NUMERIC(10,0) NOT NULL,
            ROUTING_SEQUENCE_ID NUMERIC(10,0) NOT NULL,
            ALTERNATE NVARCHAR(60),
            OBSOLETE NVARCHAR(1),
            MO_TYPE NVARCHAR(10),
            TRANSTAT NVARCHAR(1),
            TRANSID NUMERIC(10,0),
            PERSONEL_ID NVARCHAR(8),
            CONSTRAINT G_HOST_ROUTE_CODE_PK PRIMARY KEY (G_HOST_ROUTE_CODE_PK)
        );
        PRINT 'Created G_HOST_ROUTE_CODE table';
    END;

    -- TFS-2093935-JMW-0007.15: Create index for duplicate checking
    SET @ex = dbo.indexExists('G_HOST_ROUTE_CODE', 'G_HOST_ROUTE_CODE_IDX1');
    IF @ex < 1
    BEGIN
        CREATE INDEX G_HOST_ROUTE_CODE_IDX1 ON G_HOST_ROUTE_CODE (
            BUSINESS_UNIT, ROUTE_CODE, ROUTING_SEQUENCE_ID, ROUTE_NUMBER,
            ROUTING_REVISION, ALTERNATE, TRANSTAT
        );
        PRINT 'Created G_HOST_ROUTE_CODE_IDX1 index for duplicate checking';
    END;

    -- Create index for agent processing
    SET @ex = dbo.indexExists('G_HOST_ROUTE_CODE', 'G_HOST_ROUTE_CODE_IDX2');
    IF @ex < 1
    BEGIN
        CREATE INDEX G_HOST_ROUTE_CODE_IDX2 ON G_HOST_ROUTE_CODE (TRANSTAT, BUSINESS_UNIT);
        PRINT 'Created G_HOST_ROUTE_CODE_IDX2 index for agent processing';
    END;

    EXECUTE update_end_step @p_update_filename = @filename;
END;
GO

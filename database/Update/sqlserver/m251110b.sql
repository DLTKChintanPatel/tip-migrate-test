/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Sandesh Jadhav
   date: 11/10/2025
   versions: 10.20
   issue: TFS-2093935-JMW-0007.13
   desc: Create G_HOST_ROUTE_OPERATION_STEPS outbound table for Host Managed Routing integration
         This table stores routing operation step records that need to be sent to the host ERP system.
         TRANSTAT values: A=Add/Insert, U=Update, D=Delete, E=Error, C=Complete
*/

DECLARE
    @filename varchar(10),
    @res int,
    @ex int;

SELECT @filename = 'm251110b';

EXEC @res = update_begin_step @p_update_filename = @filename, @p_version = '10.20';
IF @res = 1
BEGIN
    PRINT 'skipped ' + @filename;
    RETURN;
END
ELSE
BEGIN
    PRINT 'execute ' + @filename;

    -- TFS-2093935-JMW-0007.13: Create G_HOST_ROUTE_OPERATION_STEPS outbound table
    SET @ex = dbo.tableExists('G_HOST_ROUTE_OPERATION_STEPS');
    IF @ex < 1
    BEGIN
        CREATE TABLE G_HOST_ROUTE_OPERATION_STEPS (
            G_HOST_ROUTE_OPERATION_STEPS_PK NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
            ROUTE_CODE NVARCHAR(50) NOT NULL,
            OPERATION_CODE NVARCHAR(15) NOT NULL,
            STEP_ORDER NUMERIC(10,0) NOT NULL,
            AUDIT_TRAIL_REVISION NUMERIC(10,0),
            OPERATION_HOURS NUMERIC(9,4),
            BUSINESS_UNIT NVARCHAR(3) NOT NULL,
            WORK_CENTER NVARCHAR(30),
            DEPT_CODE NVARCHAR(20),
            REWORK_TYPE NVARCHAR(1),
            PRIORITY_OVERRIDE_TYPE NVARCHAR(1),
            STEP_ORDER_DESC NVARCHAR(60),
            HOST_ITEMID NUMERIC(10,0),
            HOST_MRP_TYPE NVARCHAR(12),
            HOST_ORGANIZATION NVARCHAR(10),
            ROUTE_NUMBER NUMERIC(10,0) NOT NULL,
            STEP_ORDER_SUB NUMERIC(10,0),
            REWORK_STEP NVARCHAR(1),
            ROUTING_SEQUENCE_ID NUMERIC(10,0) NOT NULL,
            ROUTING_REVISION NVARCHAR(20),
            STEP_TYPE NVARCHAR(20),
            OPERATION_TYPE NVARCHAR(20),
            LABOR_SUBCONTRACT NVARCHAR(20),
            OPERATION_RELEASE_STATUS NVARCHAR(20),
            PROCESS_TYPE NVARCHAR(20),
            RUN_TYPE NVARCHAR(20),
            SETUP_HOURS NUMERIC(9,4),
            MOVE_HOURS NUMERIC(9,4),
            QUEUE_HOURS NUMERIC(9,4),
            OVERLAP_HOURS NUMERIC(9,4),
            RATE_SOURCE NVARCHAR(20),
            KEY_RESOURCE NVARCHAR(20),
            ORGANIZATION NVARCHAR(10),
            ORG_ABBREV NVARCHAR(10),
            ENTRY_USER NVARCHAR(8),
            ENTRY_DATE DATETIME,
            CHANGE_USER NVARCHAR(8),
            CHANGE_DATE DATETIME,
            TRANSTAT NVARCHAR(1),
            CONSTRAINT G_HOST_ROUTE_OPERATION_STEPS_PK PRIMARY KEY (G_HOST_ROUTE_OPERATION_STEPS_PK)
        );
        PRINT 'Created G_HOST_ROUTE_OPERATION_STEPS table';
    END;

    -- TFS-2093935-JMW-0007.15: Create index for duplicate checking
    SET @ex = dbo.indexExists('G_HOST_ROUTE_OPERATION_STEPS', 'G_HOST_ROUTE_OP_STEPS_IDX1');
    IF @ex < 1
    BEGIN
        CREATE INDEX G_HOST_ROUTE_OP_STEPS_IDX1 ON G_HOST_ROUTE_OPERATION_STEPS (
            BUSINESS_UNIT, ROUTE_CODE, ROUTING_SEQUENCE_ID, ROUTE_NUMBER,
            ROUTING_REVISION, STEP_ORDER, STEP_ORDER_SUB, OPERATION_CODE, TRANSTAT
        );
        PRINT 'Created G_HOST_ROUTE_OP_STEPS_IDX1 index for duplicate checking';
    END;

    -- Create index for agent processing
    SET @ex = dbo.indexExists('G_HOST_ROUTE_OPERATION_STEPS', 'G_HOST_ROUTE_OP_STEPS_IDX2');
    IF @ex < 1
    BEGIN
        CREATE INDEX G_HOST_ROUTE_OP_STEPS_IDX2 ON G_HOST_ROUTE_OPERATION_STEPS (TRANSTAT, BUSINESS_UNIT);
        PRINT 'Created G_HOST_ROUTE_OP_STEPS_IDX2 index for agent processing';
    END;

    EXECUTE update_end_step @p_update_filename = @filename;
END;
GO

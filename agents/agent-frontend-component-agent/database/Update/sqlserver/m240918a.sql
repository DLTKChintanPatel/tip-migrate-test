/*
    Quality Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
    date: 9/18/2024
    versions: 10.19
    issue: 2222448
    desc: create tables NC_MARINE_LOCATION_POPUP, NC_GENERIC_POP13, NC_GENERIC_POP13_HIST, NC_CONCLUSION_POPUP, NC_CONCLUSION_POPUP_HIST if not exists
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @ex int;

SELECT @filename = 'm240918a';
EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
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
	
    BEGIN
        SET @ex = dbo.tableExists('NC_MARINE_LOCATION_POPUP');
        IF @ex < 1
            BEGIN
                CREATE TABLE NC_MARINE_LOCATION_POPUP (
                    NC_MARINE_LOCATION_POPUP_PK NUMERIC(10, 0) IDENTITY(1, 1) NOT NULL,
                    NC_LETTER NVARCHAR(2) NOT NULL,
                    NC_LETTER_ORD NUMERIC(10, 0),
                    BUSINESS_UNIT NVARCHAR(3) NOT NULL,
                    NCSN NUMERIC(10, 0) NOT NULL,
                    ABOVE_BELOW_DECK_LEVEL NVARCHAR(1),
                    AFT_FORWARD_FRAME NVARCHAR(1),
                    COMPARTMENT1 NVARCHAR(40),
                    COMPARTMENT2 NVARCHAR(40),
                    COMPARTMENT3 NVARCHAR(40),
                    COMPARTMENT4 NVARCHAR(40),
                    COMPARTMENT5 NVARCHAR(40),
                    COMPARTMENT6 NVARCHAR(40),
                    DATE_MODIFIED DATETIME,
                    DECK_DIMENSION NVARCHAR(30),
                    DECK_LEVEL NVARCHAR(20),
                    FRAME_DIMENSION NVARCHAR(30),
                    FRAME_NUMBER NVARCHAR(20),
                    LINE_NUMBER NUMERIC(10) NOT NULL,
                    LOCATION_COMMENT_MTSN NUMERIC(10),
                    LONGITUDINAL NVARCHAR(20),
                    LONGITUDINAL_DIMENSION NVARCHAR(30),
                    MODULE NVARCHAR(3),
                    PORT_CENTER_STARBOARD_FRAME NVARCHAR(1),
                    WHO_MODIFIED NVARCHAR(8),

                    CONSTRAINT NC_MARINE_LOCATION_POPUP_PK PRIMARY KEY (NC_MARINE_LOCATION_POPUP_PK)
                );
            END;

        
        SET @ex = dbo.indexExists('NC_MARINE_LOCATION_POPUP', 'NC_MARINE_LOCATION_POPUP001');
        IF @ex < 1
            BEGIN
                CREATE UNIQUE INDEX NC_MARINE_LOCATION_POPUP001 ON NC_MARINE_LOCATION_POPUP (NCSN, NC_LETTER, LINE_NUMBER, BUSINESS_UNIT);
            END;
    END;


    BEGIN
        SET @ex = dbo.tableExists('NC_GENERIC_POP13');
        IF @ex < 1
            BEGIN
                CREATE TABLE NC_GENERIC_POP13 (
                    NCSN NUMERIC(10,0) NOT NULL,
                    NC_LETTER NVARCHAR(2) NOT NULL,
                    NC_LETTER_ORD NUMERIC(10,0),
                    ESCAPE_TYPE NVARCHAR(3),
                    RESP_FOR_DEFECT_1 NVARCHAR(8),
                    RESP_FOR_DEFECT_2 NVARCHAR(8),
                    DEPARTMENT_RESP NVARCHAR(10),
                    MACHINE_NUMBER NVARCHAR(8),
                    OPERATION_NUMBER NVARCHAR(4),
                    OPTIONAL1 NVARCHAR(20),
                    OPTIONAL2 NVARCHAR(20),
                    WORK_CENTER_RESP NVARCHAR(30),
                    EMAIL_SENT NVARCHAR(1) NOT NULL,
                    WHO_MODIFIED NVARCHAR(8),
                    DATE_MODIFIED DATETIME,
                    REVISION NUMERIC(10,0) NOT NULL,
                    BUSINESS_UNIT NVARCHAR(3) NOT NULL,
                    COMSEC NVARCHAR(1) NOT NULL,
                    GFE_DD250 NVARCHAR(1) NOT NULL,
                    GFE_DD1149 NVARCHAR(1) NOT NULL,
                    CUST_SCAR_NUMBER NVARCHAR(15),
                    CUST_FURNISHED_NC NVARCHAR(1) NOT NULL,
                    CUST_NC_NUMBER NVARCHAR(15),
                    SALES_ORDER NVARCHAR(30),
                    PART_NUMBER_OUT NVARCHAR(50),
                    SERIAL_NUMBER_OUT NVARCHAR(40),
                    REVISION_OUT NVARCHAR(10),
                    NC_GENERIC_POP13_PK NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
                    DATE_EMAIL_SENT DATETIME,

                    CONSTRAINT NC_GENERIC_POP13_PK PRIMARY KEY (NC_GENERIC_POP13_PK)
                );
            END;

        
        SET @ex = dbo.indexExists('NC_GENERIC_POP13', 'NCGENERICPOP13001');
        IF @ex < 1
            BEGIN
                CREATE UNIQUE INDEX NCGENERICPOP13001 ON NC_GENERIC_POP13 (NCSN, NC_LETTER, BUSINESS_UNIT);
            END;
    END;


    BEGIN
        SET @ex = dbo.tableExists('NC_GENERIC_POP13_HIST');
        IF @ex < 1
            BEGIN
                CREATE TABLE NC_GENERIC_POP13_HIST (
                    NCSN NUMERIC(10,0) NOT NULL,
                    NC_LETTER NVARCHAR(2) NOT NULL,
                    NC_LETTER_ORD NUMERIC(10,0),
                    ESCAPE_TYPE NVARCHAR(3),
                    RESP_FOR_DEFECT_1 NVARCHAR(8),
                    RESP_FOR_DEFECT_2 NVARCHAR(8),
                    DEPARTMENT_RESP NVARCHAR(10),
                    MACHINE_NUMBER NVARCHAR(8),
                    OPERATION_NUMBER NVARCHAR(4),
                    OPTIONAL1 NVARCHAR(20),
                    OPTIONAL2 NVARCHAR(20),
                    WORK_CENTER_RESP NVARCHAR(30),
                    EMAIL_SENT NVARCHAR(1) NOT NULL,
                    WHO_MODIFIED NVARCHAR(8),
                    DATE_MODIFIED DATETIME,
                    REVISION NUMERIC(10,0) NOT NULL,
                    BUSINESS_UNIT NVARCHAR(3) NOT NULL,
                    COMSEC NVARCHAR(1) NOT NULL,
                    GFE_DD250 NVARCHAR(1) NOT NULL,
                    GFE_DD1149 NVARCHAR(1) NOT NULL,
                    CUST_SCAR_NUMBER NVARCHAR(15),
                    CUST_FURNISHED_NC NVARCHAR(1) NOT NULL,
                    CUST_NC_NUMBER NVARCHAR(15),
                    SALES_ORDER NVARCHAR(30),
                    PART_NUMBER_OUT NVARCHAR(50),
                    SERIAL_NUMBER_OUT NVARCHAR(40),
                    REVISION_OUT NVARCHAR(10),
                    NC_GENERIC_POP13_HIST_PK NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
                    DATE_EMAIL_SENT DATETIME,

                    CONSTRAINT NC_GENERIC_POP13_HIST_PK PRIMARY KEY (NC_GENERIC_POP13_HIST_PK)
                );
            END;

        
        SET @ex = dbo.indexExists('NC_GENERIC_POP13_HIST', 'NCGENERICPOP13HIST001');
        IF @ex < 1
            BEGIN
                CREATE UNIQUE INDEX NCGENERICPOP13HIST001 ON NC_GENERIC_POP13_HIST (NCSN, NC_LETTER, REVISION, BUSINESS_UNIT);
            END;
    END;
	

    BEGIN
        SET @ex = dbo.tableExists('NC_CONCLUSION_POPUP');
        IF @ex < 1
            BEGIN
                CREATE TABLE NC_CONCLUSION_POPUP (
                    NCSN NUMERIC(10,0) NOT NULL,
                    BUSINESS_UNIT NVARCHAR(3) NOT NULL,
                    NC_LETTER NVARCHAR(2) NOT NULL,
                    LINE_NUMBER NUMERIC(10,0) NOT NULL,
                    NC_LETTER_ORD NUMERIC(10,0),
                    WHO_MODIFIED NVARCHAR(8),
                    DATE_MODIFIED DATETIME NULL,
                    METHOD_CODE NVARCHAR(6),
                    RESULT_CODE NVARCHAR(6),
                    CONCLUSION_CODE NVARCHAR(6),
                    REMEDIAL_ACTION_CODE NVARCHAR(6),
                    COMMENTS_MTSN NUMERIC(10,0),
                    ATTACHMENT_GRP NUMERIC(10,0) NOT NULL,
                    REVISION NUMERIC(10,0) NOT NULL,
                    NC_CONCLUSION_POPUP_PK NUMERIC(10,0) IDENTITY(1,1) NOT NULL,

                    CONSTRAINT NC_CONCLUSION_POPUP_PK PRIMARY KEY (NC_CONCLUSION_POPUP_PK)
                );
            END;

        
        SET @ex = dbo.indexExists('NC_CONCLUSION_POPUP', 'NC_CONCLUSION_POPUP001');
        IF @ex < 1
            BEGIN
                CREATE UNIQUE INDEX NC_CONCLUSION_POPUP001 ON NC_CONCLUSION_POPUP (NCSN, NC_LETTER, LINE_NUMBER, BUSINESS_UNIT);
            END;
    END;


    BEGIN
        SET @ex = dbo.tableExists('NC_CONCLUSION_POPUP_HIST');
        IF @ex < 1
            BEGIN
                CREATE TABLE NC_CONCLUSION_POPUP_HIST (
                    NCSN NUMERIC(10,0) NOT NULL,
                    BUSINESS_UNIT NVARCHAR(3) NOT NULL,
                    NC_LETTER NVARCHAR(2) NOT NULL,
                    LINE_NUMBER NUMERIC(10,0) NOT NULL,
                    NC_LETTER_ORD NUMERIC(10,0),
                    WHO_MODIFIED NVARCHAR(8),
                    DATE_MODIFIED DATETIME NULL,
                    METHOD_CODE NVARCHAR(6),
                    RESULT_CODE NVARCHAR(6),
                    CONCLUSION_CODE NVARCHAR(6),
                    REMEDIAL_ACTION_CODE NVARCHAR(6),
                    COMMENTS_MTSN NUMERIC(10,0),
                    ATTACHMENT_GRP NUMERIC(10,0) NOT NULL,
                    REVISION NUMERIC(10,0) NOT NULL,
                    NC_CONCLUSION_POPUP_PK NUMERIC(10,0),
                    NC_CONCLUSION_POPUP_HIST_PK NUMERIC(10,0) IDENTITY(1,1) NOT NULL,

                    CONSTRAINT NC_CONCLUSION_POPUP_HIST_PK PRIMARY KEY (NC_CONCLUSION_POPUP_HIST_PK)
                );
            END;

        
        SET @ex = dbo.indexExists('NC_CONCLUSION_POPUP_HIST', 'NC_CONCLUSION_POPUP_HIST001');
        IF @ex < 1
            BEGIN
                CREATE UNIQUE INDEX NC_CONCLUSION_POPUP_HIST001 ON NC_CONCLUSION_POPUP_HIST (NCSN, NC_LETTER, LINE_NUMBER, REVISION, BUSINESS_UNIT);
            END;
    END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO

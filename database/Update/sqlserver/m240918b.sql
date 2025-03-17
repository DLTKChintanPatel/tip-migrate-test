/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 9/18/2024
   versions: 10.19
      issue: 2222448
       desc: Create table NC_GENERIC_POP1, NC_GENERIC_POP5, NC_GENERIC_POP6, CA_GENERIC_POP1, CA_GENERIC_POP2 if not exists
*/

DECLARE @filename varchar(10);
DECLARE @res int
DECLARE @ex int

SELECT @filename = 'm240918b';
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
    
    -----------------NC_GENERIC_POP1--------------------
	SET @ex = dbo.tableExists('NC_GENERIC_POP1');
	IF @ex < 1
	BEGIN
		CREATE TABLE NC_GENERIC_POP1 (
            NCSN numeric(10,0) NULL,
            NC_LETTER nvarchar(2) NULL,
            NC_LINE numeric(10,0) NULL,
            PROCEDURE_TEST nvarchar(15) NULL,
            PARAGRAPH nvarchar(10) NULL,
            ENVIRONMENT_CODE nvarchar(2) NULL,
            ETM nvarchar(7) NULL,
            REF_DES nvarchar(10) NULL,
            DAR_NBR nvarchar(7) NULL,
            TECH_ID_TEST nvarchar(8) NULL,
            PROCEDURE_FAIL nvarchar(15) NULL,
            SYMPTOM_CODE nvarchar(2) NULL,
            SYSTEM_CORRECTED nvarchar(1) NULL,
            COAT_REQUIRED nvarchar(1) NULL,
            NEXT_TFR nvarchar(10) NULL,
            TECH_ID_FAILURE nvarchar(8) NULL,
            OPER_ID_FAILURE nvarchar(8) NULL,
            OPER_DATE_FAILURE datetime NULL,
            QUAL_ID_FAILURE nvarchar(8) NULL,
            QUAL_DATE_FAILURE datetime NULL,
            MANUFACTURE_CODE nvarchar(10) NULL,
            DATE_CODE_OUT nvarchar(8) NULL,
            DATE_CODE_IN nvarchar(8) NULL,
            SERIAL_NO_OUT nvarchar(40) NULL,
            SERIAL_NO_IN nvarchar(40) NULL,
            OPER_ID_REMOVE nvarchar(8) NULL,
            OPER_DATE_REMOVE datetime NULL,
            QUAL_ID_REMOVE nvarchar(8) NULL,
            QUAL_DATE_REMOVE datetime NULL,
            TEST_TECH_DATE datetime NULL,
            NC_LETTER_ORD numeric(10,0) NULL,
            CHAR_OPER nvarchar(15) NULL,
            REF_LOC nvarchar(15) NULL,
            REWORK_HRS numeric(8,2) NULL,
            BUSINESS_UNIT nvarchar(3) NOT NULL,
            OPER_ID_3 nvarchar(8) NULL,
            HOURS_1 numeric(8,2) NULL,
            HOURS_2 numeric(8,2) NULL,
            HOURS_3 numeric(8,2) NULL,
            NC_GENERIC_POP1_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
            CONSTRAINT NC_GENERIC_POP1_PK PRIMARY KEY (NC_GENERIC_POP1_PK)
        );
	END;
    	
	SET @ex = dbo.indexExists('NC_GENERIC_POP1', 'NCGENERICPOP1001');
	IF @ex < 1
	BEGIN
	    CREATE INDEX NCGENERICPOP1001 ON NC_GENERIC_POP1 ( NCSN, NC_LETTER, NC_LINE, BUSINESS_UNIT );
	END;


    -----------------NC_GENERIC_POP5--------------------
    SET @ex = dbo.tableExists('NC_GENERIC_POP5');
	IF @ex < 1
	BEGIN
		CREATE TABLE NC_GENERIC_POP5 (
            NCSN numeric(10,0) NOT NULL,
            NC_LETTER nvarchar(2) NOT NULL,
            LINE_NUMBER numeric(10,0) NOT NULL,
            TEST_TYPE nvarchar(1) NULL,
            ACTIVITY nvarchar(1) NULL,
            REFERENCE_DESIG nvarchar(8) NULL,
            TEMPERATURE nvarchar(1) NULL,
            MFG_PART_NUMBER nvarchar(16) NULL,
            MFG_NAME nvarchar(20) NULL,
            DATE_CODE nvarchar(6) NULL,
            FAULT_CORRECTED nvarchar(1) NULL,
            QTY_REQUIRED numeric(10,0) NULL,
            MTL_REQ_FLAG nvarchar(1) NULL,
            MTL_ISSUE_IND nvarchar(1) NULL,
            NC_LETTER_ORD numeric(10,0) NULL,
            BUSINESS_UNIT nvarchar(3) NOT NULL,
            NC_GENERIC_POP5_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
            CONSTRAINT NC_GENERIC_POP5_PK PRIMARY KEY (NC_GENERIC_POP5_PK)
        );
	END;
    	
	SET @ex = dbo.indexExists('NC_GENERIC_POP5', 'NCGENERICPOP5001');
	IF @ex < 1
	BEGIN
	    CREATE UNIQUE INDEX NCGENERICPOP5001 ON NC_GENERIC_POP5 ( NCSN , NC_LETTER , LINE_NUMBER , BUSINESS_UNIT );
	END;

    -----------------NC_GENERIC_POP6--------------------
    SET @ex = dbo.tableExists('NC_GENERIC_POP6');
	IF @ex < 1
	BEGIN
		CREATE TABLE NC_GENERIC_POP6 (
            NCSN numeric(10,0) NOT NULL,
            NC_LETTER nvarchar(2) NOT NULL,
            LINE_NUMBER numeric(10,0) NOT NULL,
            DISCOVERY_OP nvarchar(10) NULL,
            DATE_DISCOVERED datetime NULL,
            DEPARTMENT_RESP nvarchar(10) NULL,
            PART_NUMBER nvarchar(50) NULL,
            DRAWING_NUMBER nvarchar(30) NULL,
            DRAWING_REV nvarchar(10) NULL,
            DRAWING_SHEET nvarchar(4) NULL,
            DRAWING_ZONE nvarchar(4) NULL,
            CHARASTIC_MTSN numeric(10,0) NULL,
            EXTENT_MTSN numeric(10,0) NULL,
            NC_LETTER_ORD numeric(10,0) NULL,
            DRAW_ATTACH1 nvarchar(15) NULL,
            DRAW_ATTACH2 nvarchar(15) NULL,
            DRAW_ATTACH3 nvarchar(15) NULL,
            DRAW_ATTACH4 nvarchar(15) NULL,
            BUSINESS_UNIT nvarchar(3) NOT NULL,
            LOCATION_RESP nvarchar(60) NULL,
            WORK_CENTER_RESP nvarchar(30) NULL,
            NC_GENERIC_POP6_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
            CONSTRAINT NC_GENERIC_POP6_PK PRIMARY KEY (NC_GENERIC_POP6_PK)
        );
	END;
    	
	SET @ex = dbo.indexExists('NC_GENERIC_POP6', 'NCGENERICPOP6001');
	IF @ex < 1
	BEGIN
	    CREATE UNIQUE INDEX NCGENERICPOP6001 ON NC_GENERIC_POP6 (NCSN, NC_LETTER, LINE_NUMBER, BUSINESS_UNIT);
	END;

    -----------------CA_GENERIC_POP1--------------------
    SET @ex = dbo.tableExists('CA_GENERIC_POP1');
	IF @ex < 1
	BEGIN
		CREATE TABLE CA_GENERIC_POP1 (
            CASN numeric(10,0) NOT NULL,
            CA_LETTER nvarchar(2) NOT NULL,
            DISCOVERY_OP nvarchar(10) NULL,
            DATE_DISCOVERED datetime NULL,
            DEPARTMENT_RESP nvarchar(10) NULL,
            PART_NUMBER nvarchar(50) NULL,
            DRAWING_NUMBER nvarchar(30) NULL,
            DRAWING_REV nvarchar(10) NULL,
            DRAWING_SHEET nvarchar(4) NULL,
            DRAWING_ZONE nvarchar(4) NULL,
            CHARASTIC_MTSN numeric(10,0) NULL,
            EXTENT_MTSN numeric(10,0) NULL,
            DRAW_ATTACH1 nvarchar(15) NULL,
            DRAW_ATTACH2 nvarchar(15) NULL,
            DRAW_ATTACH3 nvarchar(15) NULL,
            DRAW_ATTACH4 nvarchar(15) NULL,
            BUSINESS_UNIT nvarchar(3) NOT NULL,
            CA_LETTER_ORD numeric(10,0) NULL,
            LOCATION_RESP nvarchar(60) NULL,
            WORK_CENTER_RESP nvarchar(30) NULL,
            CA_GENERIC_POP1_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
            CONSTRAINT CA_GENERIC_POP1_PK PRIMARY KEY (CA_GENERIC_POP1_PK)
        );
	END;
    	
	SET @ex = dbo.indexExists('CA_GENERIC_POP1', 'CAGENERICPOP1001');
	IF @ex < 1
	BEGIN
	    CREATE UNIQUE INDEX CAGENERICPOP1001 ON CA_GENERIC_POP1 ( CASN , CA_LETTER , BUSINESS_UNIT );
	END;

    -----------------CA_GENERIC_POP2--------------------
    SET @ex = dbo.tableExists('CA_GENERIC_POP2');
	IF @ex < 1
	BEGIN
		CREATE TABLE CA_GENERIC_POP2 (
            CASN numeric(10,0) NOT NULL,
            CA_LETTER nvarchar(2) NOT NULL,
            REF_DOC_NBR nvarchar(20) NULL,
            DATE_FOUND datetime NULL,
            DATE_RESP_CMPLT datetime NULL,
            DATE_FLWUP_CMPLT datetime NULL,
            POINT_OF_CONTACT nvarchar(20) NULL,
            FLWUP_AUDITOR nvarchar(20) NULL,
            CUST_CONTACT nvarchar(20) NULL,
            CHNG_DOC_NBR nvarchar(20) NULL,
            CHRG_NBR nvarchar(20) NULL,
            DATE_REQ_RELEASE datetime NULL,
            DATE_MFG_RELEASE datetime NULL,
            START_EFFECTIVITY nvarchar(20) NULL,
            DATE_ENG_APPROVAL datetime NULL,
            DATE_CUST_SUBMIT datetime NULL,
            DATE_CUST_DISP datetime NULL,
            DATE_DRAFT_SUBMIT datetime NULL,
            DATE_ADV_RELEASE datetime NULL,
            DATE_ATTACHMENT datetime NULL,
            REF_DOC_1 nvarchar(20) NULL,
            CHNG_DOC_STATUS nvarchar(5) NULL,
            NEW_REVISION nvarchar(5) NULL,
            AFFECTS_ILS nvarchar(1) NULL,
            DATE_CHNG_DOC_CMPLT datetime NULL,
            REF_DOC_2 nvarchar(20) NULL,
            BUSINESS_UNIT nvarchar(3) NOT NULL,
            CHANGE_DOC_START_DATE datetime NULL,
            PLANNED_DATE_ENG_APPROVAL datetime NULL,
            CA_LETTER_ORD numeric(10,0) NULL,
            CA_GENERIC_POP2_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
            CONSTRAINT CA_GENERIC_POP2_PK PRIMARY KEY (CA_GENERIC_POP2_PK)
        );
	END;
    	
	SET @ex = dbo.indexExists('CA_GENERIC_POP2', 'CAGENERICPOP2001');
	IF @ex < 1
	BEGIN
	    CREATE UNIQUE INDEX CAGENERICPOP2001 ON CA_GENERIC_POP2 ( CASN , CA_LETTER , BUSINESS_UNIT );
	END;

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO
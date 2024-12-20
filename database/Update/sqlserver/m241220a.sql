/*
    Quality Database Modification SQL Script
    Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
    date: 12/20/2024
    versions: 18.8
    issue: 2158036
    desc: cherry pick NC Predisposition Popup 13 script changes from 10.19
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @ex int;
DECLARE @cname  NVARCHAR(128)
SELECT @filename = 'm241220a';
EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '18.8';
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



    -- NC_GENERIC_POP13: DELETE THE CONSTRAINT FIRST  -BEGINS
    DECLARE constraint_cur CURSOR
        FOR select o.name constraint_name
        from sys.sysconstraints c 
        join sys.objects o ON o.object_id = c.constid
        where c.id = object_id('NC_GENERIC_POP13')
        and o.type = 'PK'
            
    OPEN constraint_cur;
    
    FETCH NEXT FROM constraint_cur INTO @cname;
    
    WHILE @@FETCH_STATUS = 0
    BEGIN
        EXEC('ALTER TABLE NC_GENERIC_POP13 DROP CONSTRAINT ' + @cname);
    
        FETCH NEXT FROM constraint_cur INTO @cname;
    END;
    
    CLOSE constraint_cur;
    DEALLOCATE constraint_cur;
    -- DELETE THE CONSTRAINT FIRST  -ENDS

    
    set @ex = dbo.indexExists('NC_GENERIC_POP13', 'NC_GENERIC_POP13_PK');
    if @ex > 0
    begin
        DROP INDEX NC_GENERIC_POP13.NC_GENERIC_POP13_PK;
    end;

    ALTER TABLE NC_GENERIC_POP13 ADD CONSTRAINT NC_GENERIC_POP13_PK PRIMARY KEY (NC_GENERIC_POP13_PK);


    -- NC_GENERIC_POP13_HIST: DELETE THE CONSTRAINT FIRST  -BEGINS
    DECLARE constraint_cur CURSOR
        FOR select o.name constraint_name
        from sys.sysconstraints c 
        join sys.objects o ON o.object_id = c.constid
        where c.id = object_id('NC_GENERIC_POP13_HIST')
        and o.type = 'PK'
            
    OPEN constraint_cur;
    
    FETCH NEXT FROM constraint_cur INTO @cname;
    
    WHILE @@FETCH_STATUS = 0
    BEGIN
        EXEC('ALTER TABLE NC_GENERIC_POP13_HIST DROP CONSTRAINT ' + @cname);
    
        FETCH NEXT FROM constraint_cur INTO @cname;
    END;
    
    CLOSE constraint_cur;
    DEALLOCATE constraint_cur;
    -- DELETE THE CONSTRAINT FIRST  -ENDS

    
    set @ex = dbo.indexExists('NC_GENERIC_POP13_HIST', 'NC_GENERIC_POP13_HIST_PK');
    if @ex > 0
    begin
        DROP INDEX NC_GENERIC_POP13_HIST.NC_GENERIC_POP13_HIST_PK;
    end;

    ALTER TABLE NC_GENERIC_POP13_HIST ADD CONSTRAINT NC_GENERIC_POP13_HIST_PK PRIMARY KEY (NC_GENERIC_POP13_HIST_PK);

    

    -- (61) NC Predisposition Popup 13
		INSERT INTO G_DLL_FORMS (DLL_FORM_SN, DLL_TYPE, DLL_NAME, MODULE, FORM_TYPE, FORM_ID,
		  FORM_DESC, R_STATUS, WHO_MODIFIED, DATE_MODIFIED, APPLIES_TO_IDN, APPLIES_TO_DIS,
		  APPLIES_TO_WCA, APPLIES_TO_WPD, APPLIES_TO_WD, APPLIES_TO_WCL, APPLIES_TO_PUR, 
		  APPLIES_TO_FLW, BUSINESS_UNIT, APPLIES_TO_EVAL, APPLIES_TO_COMP, ALLOW_NESTED_CODES)
		SELECT '61' AS DLL_FORM_SN, 'Q' AS DLL_TYPE, 'ncpopup.dll' AS DLL_NAME, 
		'NC' AS MODULE, '' AS FORM_TYPE, '41' AS FORM_ID,
		'NC Predisposition Popup (13)' AS FORM_DESC, 'A' AS R_STATUS,
		'system' AS WHO_MODIFIED, GetDate() AS DATE_MODIFIED,
		'F' AS APPLIES_TO_IDN, 'F' AS APPLIES_TO_DIS, 'T' AS APPLIES_TO_WCA,
		'T' AS APPLIES_TO_WPD, 'T' AS APPLIES_TO_WD, 'F' AS APPLIES_TO_WCL,
		'F' AS APPLIES_TO_PUR, 'F' AS APPLIES_TO_FLW, BU.BUSINESS_UNIT,
		'F' AS APPLIES_TO_EVAL, 'F' AS APPLIES_TO_COMP,
		'F' AS ALLOW_NESTED_CODES
		FROM G_BUSINESS_UNIT BU 
		WHERE BU.R_STATUS = 'A'
		AND NOT EXISTS (SELECT 1 FROM G_DLL_FORMS GD WHERE GD.DLL_FORM_SN = 61 AND GD.BUSINESS_UNIT = BU.BUSINESS_UNIT);
	


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO

/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
    mods by: Enosis
       date: 01/17/2025
   versions: 10.19
      issue: 2307655
       desc: Fix Q_JOIN condition for the SR_CUSTOM_DATA table
*/

DECLARE @filename NVARCHAR(10);
DECLARE @joinText NVARCHAR(1024);
DECLARE @res INT;
DECLARE @cnt INT;

SET @filename = 'm250117a';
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

    SET @joinText = 'JOIN G_BUSINESS_UNIT ON G_BUSINESS_UNIT.BUSINESS_UNIT = G_VENDOR.BUSINESS_UNIT AND G_BUSINESS_UNIT.R_STATUS = ''''A''''';

    SELECT @cnt = COUNT(*) FROM Q_JOIN WHERE JOIN_TABLE = 'SR_CUSTOM_DATA' AND Q_TYPE = 'SM' AND JOIN_LEVEL = 1;
    IF @cnt < 1
    BEGIN
        EXEC('INSERT INTO Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_TEXT, JOIN_LEVEL) VALUES(''SR_CUSTOM_DATA'', ''SM'', ''' + @joinText + ''', 1)');
    END;
    ELSE
    BEGIN
        EXEC('UPDATE Q_JOIN SET JOIN_TEXT = ''' + @joinText + ''' WHERE JOIN_TABLE = ''SR_CUSTOM_DATA'' AND Q_TYPE = ''SM'' AND JOIN_LEVEL = 1');
    END;

    SET @joinText = '
        JOIN SR_CUSTOM_DATA %1% ON 
        (
            (
                ''''%3%'''' IN (''''smGeneral'''', ''''smCurrentRating'''') 
                AND G_VENDOR.V_NUMBER = %1%.V_NUMBER
            )
            OR
            (
                ''''%3%'''' IN (''''smAddress'''', ''''smReportSetup'''', ''''smSurveyResults'''') 
                AND 
                (
                    G_VENDOR.V_NUMBER + ''''|'''' + G_VENDOR_SITES.SITE_CODE = %1%.V_NUMBER
                    OR G_VENDOR.V_NUMBER + ''''|'''' + G_BUSINESS_UNIT.DEFAULT_SITE_CODE = %1%.V_NUMBER
                )
            )
        )
        AND G_VENDOR.BUSINESS_UNIT = %1%.BUSINESS_UNIT 
        AND %1%.ELEMENT_ID = %2% 
        AND %1%.SCREEN_NAME = ''''%3%'''' 
        AND %1%.REVISION = %4%';

    SELECT @cnt = COUNT(*) FROM Q_JOIN WHERE JOIN_TABLE = 'SR_CUSTOM_DATA' AND Q_TYPE = 'SM' AND JOIN_LEVEL = 2;
    IF @cnt < 1
    BEGIN
        EXEC('INSERT INTO Q_JOIN (JOIN_TABLE, Q_TYPE, JOIN_TEXT, JOIN_LEVEL) VALUES(''SR_CUSTOM_DATA'', ''SM'', ''' + @joinText + ''', 2)');
    END;
    ELSE
    BEGIN
        EXEC('UPDATE Q_JOIN SET JOIN_TEXT = ''' + @joinText + ''' WHERE JOIN_TABLE = ''SR_CUSTOM_DATA'' AND Q_TYPE = ''SM'' AND JOIN_LEVEL = 2');
    END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;
GO

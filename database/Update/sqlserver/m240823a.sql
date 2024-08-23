/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 08/23/2024
   versions: 10.18.4
      issue: 2203604
       desc: delete redundant data from G_AQL_SAMPLE
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
SELECT @filename = 'm240823a'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18.4';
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
		BEGIN
			SELECT * INTO TEMP_P_BU FROM (
				(SELECT PLAN_CODE, BUSINESS_UNIT FROM G_SAMPLE_PLANS GROUP BY PLAN_CODE, BUSINESS_UNIT)
				UNION
				(SELECT PLAN_CODE, BUSINESS_UNIT FROM G_AUTO_LEVEL GROUP BY PLAN_CODE, BUSINESS_UNIT)
			) AS temp;
			DELETE FROM G_AQL_SAMPLE WHERE G_AQL_SAMPLE_PK NOT IN (
				SELECT G_AQL_SAMPLE_PK FROM G_AQL_SAMPLE
				INNER JOIN TEMP_P_BU ON G_AQL_SAMPLE.PLAN_CODE=TEMP_P_BU.PLAN_CODE AND G_AQL_SAMPLE.BUSINESS_UNIT=TEMP_P_BU.BUSINESS_UNIT
			);
			DROP TABLE TEMP_P_BU;

			DELETE FROM G_AQL_SAMPLE_EXT WHERE G_AQL_SAMPLE_PK NOT IN (SELECT G_AQL_SAMPLE_PK FROM G_AQL_SAMPLE);
		END;
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
		execute update_end_step @p_update_filename = @filename;
	END
GO
/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 08/22/2024
   versions: 10.18.4
      issue: 2203604
       desc: delete duplicate records accross business units keeping records only in MBU and Standalone BU
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @cnt int;
DECLARE @mbu NVARCHAR(3);

DECLARE mbu_cursor CURSOR FOR
	WITH MaxRevisions AS (
		SELECT BUSINESS_UNIT, MAX(BUSINESS_UNIT_REV) AS max_revision
		FROM G_BUSINESS_UNIT
		GROUP BY BUSINESS_UNIT
	)
	SELECT bu.BUSINESS_UNIT
	FROM G_BUSINESS_UNIT bu
	JOIN MaxRevisions mr ON bu.BUSINESS_UNIT = mr.BUSINESS_UNIT AND bu.BUSINESS_UNIT_REV = mr.max_revision
	WHERE bu.BU_IS_MASTER_BU='T';

SELECT @filename = 'm240822b';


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
		OPEN mbu_cursor;
		FETCH NEXT FROM mbu_cursor INTO @mbu;
		WHILE @@FETCH_STATUS = 0
		BEGIN
			DELETE FROM G_SAMPLE_PLANS
			WHERE BUSINESS_UNIT IN ( -- SELECT CBUs OF the MBU
				SELECT bu.BUSINESS_UNIT FROM G_BUSINESS_UNIT bu
				JOIN ( -- SELECT BU WITH max REVISION
					SELECT gbu.BUSINESS_UNIT, MAX(gbu.BUSINESS_UNIT_REV) AS max_revision
					FROM G_BUSINESS_UNIT gbu
					GROUP BY gbu.BUSINESS_UNIT
				) AS BU_MAX_REV
				ON bu.BUSINESS_UNIT=BU_MAX_REV.BUSINESS_UNIT
				AND bu.BUSINESS_UNIT_REV=BU_MAX_REV.max_revision
				WHERE bu.PARENT_BU=@mbu AND bu.BU_IS_MASTER_BU='F'
				) AND PLAN_CODE IN ( -- SELECT SAMPLE_PLANS IN MBU, SIMILAR records FROM CBU will be removed
					SELECT gsp.PLAN_CODE FROM G_SAMPLE_PLANS gsp WHERE gsp.BUSINESS_UNIT=@mbu
				);
			FETCH NEXT FROM mbu_cursor INTO @mbu;
		END;
		CLOSE mbu_cursor;
		DEALLOCATE mbu_cursor;
	
		BEGIN
			DELETE FROM G_SAMPLE_PLANS_EXT
			WHERE G_SAMPLE_PLANS_PK NOT IN (
				SELECT G_SAMPLE_PLANS_PK FROM G_SAMPLE_PLANS
			);
		END;

		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
	execute update_end_step @p_update_filename = @filename;
	END
GO
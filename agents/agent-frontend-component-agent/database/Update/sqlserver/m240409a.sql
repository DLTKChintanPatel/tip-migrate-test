/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 04/09/2024
   versions: 10.18.1
      issue: 2109673
       desc: Setting MODULE_CODE size to 10 characters for DM_WHERE_USED table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @dupKey int
SELECT @filename = 'm240409a'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18.1';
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


	-- MODULE_CODE column is in an index in DM_WHERE_USED. Dropping the index and creating it again after changing the column, to avoid unwanted issues.
	SET @cnt = dbo.indexExists('DM_WHERE_USED', 'DM_WHERE_USED001');
    IF @cnt > 0
    BEGIN
        DROP INDEX DM_WHERE_USED.DM_WHERE_USED001;
    END;
   	SET @cnt = dbo.columnExists('DM_WHERE_USED', 'MODULE_CODE');
	IF @cnt > 0
	BEGIN
		ALTER TABLE DM_WHERE_USED ALTER COLUMN MODULE_CODE nvarchar(10) NOT NULL;
	END;
    SET @cnt = dbo.indexExists('DM_WHERE_USED', 'DM_WHERE_USED001');
    IF @cnt < 1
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
	execute update_end_step @p_update_filename = @filename;
END
GO
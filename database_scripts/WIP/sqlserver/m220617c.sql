/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 06/17/2022
   versions: 10.0.0.17
   issue: TWJ-8083
   desc:  Create new table TCM_EXCLUDED_LOCATION_CODE
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
SELECT @filename = 'm220617c'

EXECUTE @res = update_BEGIN_step @p_update_filename = @filename, @p_version = '10.0.0.17';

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
	SET @ex = dbo.tableExists('TCM_EXCLUDED_LOCATION_CODE');
	
	IF @ex < 1
	BEGIN
		CREATE TABLE TCM_EXCLUDED_LOCATION_CODE (
			LOCATE_CODE nvarchar(60) NOT NULL,
			REVISION numeric(10,0) NOT NULL,
			BUSINESS_UNIT nvarchar(3) NOT NULL,
			CONSTRAINT TCM_EXCLUDED_LOCATION_CODE_PK PRIMARY KEY (LOCATE_CODE, REVISION, BUSINESS_UNIT)
		);
	END;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_END_step @p_update_filename = @filename;
END;

GO;
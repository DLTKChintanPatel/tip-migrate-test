/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/25/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add index for tables, RI_DATE_CODE, RI_FIRST_ARTICLE, and RI_NUM_RESULT
*/

DECLARE @filename varchar(10)
select @filename = 'm211125n'
DECLARE @res int

DECLARE @ex int

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.16';
if @res = 1
Begin
  PRINT 'skipped ' + @filename
  RETURN
End
Else
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------	
	--RI_DATE_CODE
	SET @ex = dbo.indexExists('RI_DATE_CODE', 'RI_DATE_CODE004');
	IF @ex < 1
	BEGIN
		CREATE INDEX RI_DATE_CODE004 ON RI_DATE_CODE (BUSINESS_UNIT, LOT_CODE);
	END;
	
	--RI_FIRST_ARTICLE
	SET @ex = dbo.indexExists('RI_FIRST_ARTICLE', 'RI_FIRST_ARTICLE03');
	IF @ex < 1
	BEGIN
		CREATE INDEX RI_FIRST_ARTICLE03 ON RI_FIRST_ARTICLE (BUSINESS_UNIT, RISN);
	END;
	
	--RI_NUM_RESULT
	SET @ex = dbo.indexExists('RI_NUM_RESULT', 'RI_NUM_RESULT003');
	IF @ex < 1
	BEGIN
		CREATE INDEX RI_NUM_RESULT003 ON RI_NUM_RESULT (BUSINESS_UNIT, CRIT_CODE, RISN, CRIT_SN, SERIAL_NUM, PIECE, MEASUREMENT_TYPE);
	END;
	
	--RI_NUM_RESULT
	SET @ex = dbo.indexExists('RI_NUM_RESULT', 'RI_NUM_RESULT004');
	IF @ex < 1
	BEGIN
		CREATE INDEX RI_NUM_RESULT004 ON RI_NUM_RESULT (BUSINESS_UNIT, RISN);
	END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 07/10/2023
   versions: 10.0.0.17
      issue: TWJ-10762
       desc: pdate CM_RECORD_PK to Null in CM G_MANUFACTURING_PLAN for all void CMs
*/

DECLARE @filename varchar(10);
DECLARE @res int;
DECLARE @ex int;
SELECT @filename = 'm230710a';

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';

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
	set @ex = dbo.columnExists('G_MANUFACTURING_PLAN', 'CM_RECORD_PK');
    if @ex > 0
	BEGIN
		UPDATE
			G_MANUFACTURING_PLAN  
		SET
			G_MANUFACTURING_PLAN.CM_RECORD_PK = NULL
		FROM
			G_MANUFACTURING_PLAN
			INNER JOIN CM_RECORD ON CM_RECORD.CM_RECORD_PK = G_MANUFACTURING_PLAN.CM_RECORD_PK 
		WHERE
			CM_RECORD.CM_STATUS = 'VD'
	END;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_end_step @p_update_filename = @filename;
END;

GO

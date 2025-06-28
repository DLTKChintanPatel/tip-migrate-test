/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 09/20/2024
   versions: 10.19
   issue: 2238959
   desc: Update the value of PERCENT_QTY column of RI_CRITERIA, RI_COMM_CRIT, RI_COMM_CRIT_HIST, IP_CRITERIA, IP_CRITERIA_HIST
    IP_COMM_CRIT and IP_COMM_CRIT_HIST tables.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
SELECT @filename = 'm240920a'

EXECUTE @res = update_begin_step @p_update_filename = @filename, @p_version = '10.19';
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
	
	--RI_CRITERIA
    SET @ex = dbo.columnExists('RI_CRITERIA', 'PERCENT_QTY');
    IF @ex > 0
	BEGIN            
		UPDATE RI_CRITERIA SET PERCENT_QTY = 100 WHERE PERCENT_QTY IS NULL AND PLAN_CODE IN ('%', 'F');
	END;
    
    --RI_COMM_CRIT
    SET @ex = dbo.columnExists('RI_COMM_CRIT', 'PERCENT_QTY');
    IF @ex > 0
	BEGIN            
		UPDATE RI_COMM_CRIT SET PERCENT_QTY = 100 WHERE PERCENT_QTY IS NULL AND PLAN_CODE IN ('%', 'F');
	END;

    --RI_COMM_CRIT_HIST
    SET @ex = dbo.columnExists('RI_COMM_CRIT_HIST', 'PERCENT_QTY');
    IF @ex > 0
	BEGIN            
		UPDATE RI_COMM_CRIT_HIST SET PERCENT_QTY = 100 WHERE PERCENT_QTY IS NULL AND PLAN_CODE IN ('%', 'F');
	END;

    --IP_CRITERIA
    SET @ex = dbo.columnExists('IP_CRITERIA', 'PERCENT_QTY');
    IF @ex > 0
	BEGIN            
		UPDATE IP_CRITERIA SET PERCENT_QTY = 100 WHERE PERCENT_QTY IS NULL AND PLAN_CODE IN ('%', 'F');
	END;
	
	--IP_CRITERIA_HIST
    SET @ex = dbo.columnExists('IP_CRITERIA_HIST', 'PERCENT_QTY');
    IF @ex > 0
	BEGIN            
		UPDATE IP_CRITERIA_HIST SET PERCENT_QTY = 100 WHERE PERCENT_QTY IS NULL AND PLAN_CODE IN ('%', 'F');
	END;

	--IP_COMM_CRIT
    SET @ex = dbo.columnExists('IP_COMM_CRIT', 'PERCENT_QTY');
    IF @ex > 0
	BEGIN            
		UPDATE IP_COMM_CRIT SET PERCENT_QTY = 100 WHERE PERCENT_QTY IS NULL AND PLAN_CODE IN ('%', 'F');
	END;
	
	--IP_COMM_CRIT_HIST
    SET @ex = dbo.columnExists('IP_COMM_CRIT_HIST', 'PERCENT_QTY');
    IF @ex > 0
	BEGIN            
		UPDATE IP_COMM_CRIT_HIST SET PERCENT_QTY = 100 WHERE PERCENT_QTY IS NULL AND PLAN_CODE IN ('%', 'F');
	END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  EXECUTE update_end_step @p_update_filename = @filename;
END
GO
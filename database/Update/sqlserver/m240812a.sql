/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 08/12/2024
   versions: 10.19
   issue: 2080260
   desc:  Set AQL = 0 if AQL is NULL for PLAN_CODE <> '%' or 'F' of IP_COMM_CRIT, IP_CRITERI, IP_CRITERI_HIST, RI_COMM_CRIT, RI_CRITERIA, IP_COMM_CRIT_HIST, RI_COMM_CRIT_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
SELECT @filename = 'm240812a'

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
   
    --RI_COMM_CRIT
    SET @ex = dbo.columnExists('RI_COMM_CRIT', 'AQL');
    IF @ex > 0
	BEGIN            
		UPDATE RI_COMM_CRIT SET AQL = 0 WHERE  AQL IS NULL AND PLAN_CODE NOT IN ('%', 'F');
	END;
	
	--RI_COMM_CRIT_HIST
    SET @ex = dbo.columnExists('RI_COMM_CRIT_HIST', 'AQL');
    IF @ex > 0
	BEGIN            
		UPDATE RI_COMM_CRIT_HIST SET AQL = 0 WHERE  AQL IS NULL AND PLAN_CODE NOT IN ('%', 'F');
	END;
	
	--RI_CRITERIA
    SET @ex = dbo.columnExists('RI_CRITERIA', 'AQL');
    IF @ex > 0
	BEGIN            
		UPDATE RI_CRITERIA SET AQL = 0 WHERE  AQL IS NULL AND PLAN_CODE NOT IN ('%', 'F');
	END;
	
	--IP_COMM_CRIT
    SET @ex = dbo.columnExists('IP_COMM_CRIT', 'AQL');
    IF @ex > 0
	BEGIN            
		UPDATE IP_COMM_CRIT SET AQL = 0 WHERE  AQL IS NULL AND PLAN_CODE NOT IN ('%', 'F');
	END;
	
	--IP_COMM_CRIT_HIST
    SET @ex = dbo.columnExists('IP_COMM_CRIT_HIST', 'AQL');
    IF @ex > 0
	BEGIN            
		UPDATE IP_COMM_CRIT_HIST SET AQL = 0 WHERE  AQL IS NULL AND PLAN_CODE NOT IN ('%', 'F');
	END;
	
	--IP_CRITERIA
    SET @ex = dbo.columnExists('IP_CRITERIA', 'AQL');
    IF @ex > 0
	BEGIN            
		UPDATE IP_CRITERIA SET AQL = 0 WHERE  AQL IS NULL AND PLAN_CODE NOT IN ('%', 'F');
	END;
	
	--IP_CRITERIA_HIST
    SET @ex = dbo.columnExists('IP_CRITERIA_HIST', 'AQL');
    IF @ex > 0
	BEGIN            
		UPDATE IP_CRITERIA_HIST SET AQL = 0 WHERE  AQL IS NULL AND PLAN_CODE NOT IN ('%', 'F');
	END;
   
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  EXECUTE update_end_step @p_update_filename = @filename;
END
GO
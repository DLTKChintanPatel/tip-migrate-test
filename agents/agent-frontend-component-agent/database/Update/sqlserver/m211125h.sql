/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/25/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Create index APQ_CUSTOM_DATA001 on APQ_CUSTOM_DATA.
             Create index APQ_RECORD002, APQ_RECORD003, APQ_RECORD004, APQ_RECORD005, APQ_RECORD006 on APQ_RECORD.
             Create index APQ_TASK_PLAN001, APQ_TASK_PLAN002, APQ_TASK_PLAN003, APQ_TASK_PLAN004 on APQ_TASK_PLAN.
             Create index APQ_TASK_PLAN_HIST002 on APQ_TASK_PLAN_HIST.
             Create index APQ_TYPE002 on APQ_TYPE.
             Create index APQ_PROCESS_REPORT001 on APQ_PROCESS_REPORT.
             Create index APQ_TYPE_RPT_TYPE_REL002 on APQ_TYPE_RPT_TYPE_REL.
             Create index CA_APPR002 on CA_APPR.
             Create index CA_CUSTOM_DATA001, CA_CUSTOM_DATA002 on CA_CUSTOM_DATA.
             Create index CA_HUMAN_FACTOR_CATEGORY003 on CA_HUMAN_FACTOR_CATEGORY.
             Create index CA_PROCESS_REPORT2 on CA_PROCESS_REPORT.
             Create index CA_TASK_PLAN003 on CA_TASK_PLAN.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211125h'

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

  
  SET @ex = dbo.indexExists('APQ_CUSTOM_DATA', 'APQ_CUSTOM_DATA001');
  IF @ex < 1
  BEGIN
  CREATE INDEX "APQ_CUSTOM_DATA001" ON "APQ_CUSTOM_DATA" ("BUSINESS_UNIT", "APQSN", "SCREEN_NAME", "ELEMENT_ID", "REVISION");
  END;
  
  SET @ex = dbo.indexExists('APQ_RECORD', 'APQ_RECORD002');
  IF @ex < 1
  BEGIN
  CREATE INDEX "APQ_RECORD002" ON "APQ_RECORD" ("APQ_STATUS", "BUSINESS_UNIT");
  END;
  
  SET @ex = dbo.indexExists('APQ_RECORD', 'APQ_RECORD003');
  IF @ex < 1
  BEGIN
  CREATE INDEX "APQ_RECORD003" ON "APQ_RECORD" ("APQ_WHO_RESP", "BUSINESS_UNIT");
  END;
  
  SET @ex = dbo.indexExists('APQ_RECORD', 'APQ_RECORD004');
  IF @ex < 1
  BEGIN
  CREATE INDEX "APQ_RECORD004" ON "APQ_RECORD" ("BUSINESS_UNIT", "APQNUMBER");
  END;
  
  SET @ex = dbo.indexExists('APQ_RECORD', 'APQ_RECORD005');
  IF @ex < 1
  BEGIN
  CREATE INDEX "APQ_RECORD005" ON "APQ_RECORD" ("APQ_TYPE", "BUSINESS_UNIT");
  END;
  
  SET @ex = dbo.indexExists('APQ_RECORD', 'APQ_RECORD006');
  IF @ex < 1
  BEGIN
  CREATE INDEX "APQ_RECORD006" ON "APQ_RECORD" ("BUSINESS_UNIT", "NEXT_ESC_DATE", "APQ_STATUS");
  END;
  
  SET @ex = dbo.indexExists('APQ_TASK_PLAN', 'APQ_TASK_PLAN002');
  IF @ex < 1
  BEGIN
  CREATE INDEX "APQ_TASK_PLAN002" ON "APQ_TASK_PLAN" ("BUSINESS_UNIT", "APQSN");
  END;
  
  SET @ex = dbo.indexExists('APQ_TASK_PLAN', 'APQ_TASK_PLAN003');
  IF @ex < 1
  BEGIN
  CREATE INDEX "APQ_TASK_PLAN003" ON "APQ_TASK_PLAN" ("ASSIGN_TO", "BUSINESS_UNIT");
  END;
  
  SET @ex = dbo.indexExists('APQ_TASK_PLAN', 'APQ_TASK_PLAN004');
  IF @ex < 1
  BEGIN
  CREATE INDEX "APQ_TASK_PLAN004" ON "APQ_TASK_PLAN" ("BUSINESS_UNIT", "NEXT_ESC_DATE");
  END;
  
  SET @ex = dbo.indexExists('APQ_TASK_PLAN_HIST', 'APQ_TASK_PLAN_HIST002');
  IF @ex < 1
  BEGIN
  CREATE INDEX "APQ_TASK_PLAN_HIST002" ON "APQ_TASK_PLAN_HIST" ("BUSINESS_UNIT", "APQSN");
  END;
  
  SET @ex = dbo.indexExists('APQ_TYPE', 'APQ_TYPE002');
  IF @ex < 1
  BEGIN
  CREATE INDEX "APQ_TYPE002" ON "APQ_TYPE" ("BUSINESS_UNIT");
  END;
  
  SET @ex = dbo.indexExists('APQ_PROCESS_REPORT', 'APQ_PROCESS_REPORT001');
  IF @ex < 1
  BEGIN
  CREATE UNIQUE INDEX "APQ_PROCESS_REPORT001" ON "APQ_PROCESS_REPORT" ("APQ_RPT_TYPE", "BUSINESS_UNIT");
  END;
  
  SET @ex = dbo.indexExists('APQ_TYPE_RPT_TYPE_REL', 'APQ_TYPE_RPT_TYPE_REL002');
  IF @ex < 1
  BEGIN
  CREATE INDEX "APQ_TYPE_RPT_TYPE_REL002" ON "APQ_TYPE_RPT_TYPE_REL" ("BUSINESS_UNIT");
  END;
  
  SET @ex = dbo.indexExists('CA_APPR', 'CA_APPR002');
  IF @ex < 1
  BEGIN
  CREATE INDEX "CA_APPR002" ON "CA_APPR" ("CASN", "BUSINESS_UNIT", "REVISION");
  END;
  
  SET @ex = dbo.indexExists('CA_CUSTOM_DATA', 'CA_CUSTOM_DATA001');
  IF @ex < 1
  BEGIN
  CREATE INDEX "CA_CUSTOM_DATA001" ON "CA_CUSTOM_DATA" ("BUSINESS_UNIT", "CASN", "SCREEN_NAME", "CA_LETTER", "ELEMENT_ID");
  END;
  
  SET @ex = dbo.indexExists('CA_CUSTOM_DATA', 'CA_CUSTOM_DATA002');
  IF @ex < 1
  BEGIN
  CREATE INDEX "CA_CUSTOM_DATA002" ON "CA_CUSTOM_DATA" ("BUSINESS_UNIT", "CASN", "SCREEN_NAME", "ELEMENT_ID", "REVISION");
  END;
  
  SET @ex = dbo.indexExists('CA_HUMAN_FACTOR_CATEGORY', 'CA_HUMAN_FACTOR_CATEGORY003');
  IF @ex < 1
  BEGIN
  CREATE INDEX "CA_HUMAN_FACTOR_CATEGORY003" ON "CA_HUMAN_FACTOR_CATEGORY" ("BUSINESS_UNIT");
  END;
  
  SET @ex = dbo.indexExists('CA_PROCESS_REPORT', 'CA_PROCESS_REPORT2');
  IF @ex < 1
  BEGIN
  CREATE INDEX "CA_PROCESS_REPORT2" ON "CA_PROCESS_REPORT" ("BUSINESS_UNIT");
  END;
  
  SET @ex = dbo.indexExists('CA_TASK_PLAN', 'CA_TASK_PLAN003');
  IF @ex < 1
  BEGIN
  CREATE INDEX "CA_TASK_PLAN003" ON "CA_TASK_PLAN" ("ASSIGN_TO", "BUSINESS_UNIT");
  END;
  

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

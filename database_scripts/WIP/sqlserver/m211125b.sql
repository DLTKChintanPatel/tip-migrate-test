/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/25/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add additional performance indices
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm211125b'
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
	
	set @ex = dbo.indexExists('CM_TASK_PLAN', 'CM_TASK_PLAN002');
	if @ex < 1
	begin
	    CREATE INDEX CM_TASK_PLAN002 ON CM_TASK_PLAN (BUSINESS_UNIT, CMSN);
	end;	
	
	set @ex = dbo.indexExists('CM_TASK_PLAN', 'CM_TASK_PLAN003');
	if @ex < 1
	begin
	    CREATE INDEX CM_TASK_PLAN003 ON CM_TASK_PLAN (BUSINESS_UNIT, NEXT_ESC_DATE);
	end;
	
	set @ex = dbo.indexExists('CM_TASK_PLAN_HIST', 'CM_TASK_PLAN_HIST002');
	if @ex < 1
	begin
	    CREATE INDEX CM_TASK_PLAN_HIST002 ON CM_TASK_PLAN_HIST (BUSINESS_UNIT, CMSN);
	end;
	
	set @ex = dbo.indexExists('CORRECT', 'CORRECT006');
	if @ex < 1
	begin
	    CREATE INDEX CORRECT006 ON CORRECT(BUSINESS_UNIT, CANUMBER);
	end;
	
	set @ex = dbo.indexExists('DM_DOCUMENT', 'DM_DOCUMENT003');
	if @ex < 1
	begin
	    CREATE INDEX DM_DOCUMENT003 ON DM_DOCUMENT(BUSINESS_UNIT, DM_TYPE_CODE));
	end;
	
	
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

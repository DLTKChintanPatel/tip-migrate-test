/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020  
     Mods by    : Rama
     Create date: 11/02/2020
     versions   : V7.10.13
     TIP ID     : 36706
     Description: Script to add column 'APPLIES_TO_PM_DAYS' in table(GT_COMM_CRIT, GT_COMM_CRIT_HIST, GT_CAL_CRITERIA and GT_CAL_CRITERIAHST)
     new fields : APPLIES_TO_PM_DAYS in table(GT_COMM_CRIT, GT_COMM_CRIT_HIST, GT_CAL_CRITERIA and GT_CAL_CRITERIAHST)
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200211b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.12';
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

	set @ex = dbo.columnExists('GT_COMM_CRIT', 'APPLIES_TO_PM_DAYS');
	if @ex < 1
	begin
	  ALTER TABLE GT_COMM_CRIT ADD APPLIES_TO_PM_DAYS nvarchar(1) NOT NULL DEFAULT ('F');
	end;
	
	set @ex = dbo.columnExists('GT_COMM_CRIT_HIST', 'APPLIES_TO_PM_DAYS');
	if @ex < 1
	begin
	  ALTER TABLE GT_COMM_CRIT_HIST ADD APPLIES_TO_PM_DAYS nvarchar(1) NOT NULL DEFAULT ('F');
	end;
	
	set @ex = dbo.columnExists('GT_CAL_CRITERIA', 'APPLIES_TO_PM_DAYS');
	if @ex < 1
	begin
	  ALTER TABLE GT_CAL_CRITERIA ADD APPLIES_TO_PM_DAYS nvarchar(1) NOT NULL DEFAULT ('F');
	end;
	
	set @ex = dbo.columnExists('GT_CAL_CRITERIAHST', 'APPLIES_TO_PM_DAYS');
	if @ex < 1
	begin
	  ALTER TABLE GT_CAL_CRITERIAHST ADD APPLIES_TO_PM_DAYS nvarchar(1) NOT NULL DEFAULT ('F');
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

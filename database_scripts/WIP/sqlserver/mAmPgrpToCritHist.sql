

/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 09/04/2021
   versions: 10.0.0.16
   issue: TWJ-4332
   desc:  Create new table DAM_PGRP_TO_CRIT_HIST if not exists
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210409a'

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
	set @ex = dbo.tableExists('AM_PGRP_TO_CRIT_HIST');
	if @ex < 1
	begin
		CREATE TABLE AM_PGRP_TO_CRIT_HIST (
			PART_GROUP NVARCHAR(20) NOT NULL,
			CRIT_CODE NVARCHAR(20) NOT NULL,
			CRIT_CODE_ORDER NUMERIC(10,0),
			ORIG_BUSINESS_UNIT NVARCHAR(3) NOT NULL,
			BUSINESS_UNIT NVARCHAR(3) NOT NULL,
			R_STATUS NVARCHAR(1),
			WHO_MODIFIED NVARCHAR(8),
			DATE_MODIFIED DATETIME
		);
	end;
	

	set @ex = dbo.indexExists('AM_PGRP_TO_CRIT_HIST', 'AM_PGRP_TO_CRIT_HIST001');
	if @ex < 1
	begin
	    CREATE INDEX AM_PGRP_TO_CRIT_HIST001 ON AM_PGRP_TO_CRIT_HIST (BUSINESS_UNIT, PART_GROUP, CRIT_CODE);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
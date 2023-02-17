/*
   Quality Database ModIFication SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Noah Ratzburg
       date: 02/17/2023
   versions: 10.0.0.17
      issue: TWJ-9471
       desc: Add column MFG_PCT_COMPLETE to SN_TRANS_HIST and SN_TRANS_HIST_AUDIT table NUMERIC max length 3, decimal precision 0.
			 This field is to have a default value of 0.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm230217a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
	IF COL_LENGTH('SN_TRANS_HIST','MFG_PCT_COMPLETE') IS NULL
	BEGIN
		ALTER TABLE SN_TRANS_HIST
		ADD MFG_PCT_COMPLETE NUMERIC(3,0) DEFAULT 0
	END
	
	IF COL_LENGTH('SN_TRANS_HIST_AUDIT','MFG_PCT_COMPLETE') IS NULL
	BEGIN
		ALTER TABLE SN_TRANS_HIST_AUDIT
		ADD MFG_PCT_COMPLETE NUMERIC(3,0) DEFAULT 0
	END

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

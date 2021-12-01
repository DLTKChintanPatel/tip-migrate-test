/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/23/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Add index SN_CUSTOM_DATA001, SN_CUSTOM_DATA002 on table SN_CUSTOM_DATA
*/

DECLARE @filename varchar(10)
select @filename = 'm211123ce'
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
	SET @ex = dbo.indexExists('SN_CUSTOM_DATA', 'SN_CUSTOM_DATA001');
	IF @ex < 1
	BEGIN
		CREATE INDEX SN_CUSTOM_DATA001 ON SN_CUSTOM_DATA (BUSINESS_UNIT, ELEMENT_ID, R_STATUS, REVISION, SCREEN_NAME, SNSN);
	END;

	SET @ex = dbo.indexExists('SN_CUSTOM_DATA', 'SN_CUSTOM_DATA002');
	IF @ex < 1
	BEGIN
		CREATE INDEX SN_CUSTOM_DATA002 ON SN_CUSTOM_DATA (BUSINESS_UNIT, ELEMENT_ID, R_STATUS, REVISION, SCREEN_NAME, SERIAL_NUM, SN_TRANS_HIST_SNSN, SNSN);
	END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
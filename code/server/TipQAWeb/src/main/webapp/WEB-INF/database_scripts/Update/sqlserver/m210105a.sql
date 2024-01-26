/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 01/05/2021
   versions: 10.0.0.15
      issue: TWJ-2258
       desc: Remove bad data from SN_UPPER_LEVEL table 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210105a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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
	
	UPDATE SN_UPPER_LEVEL  SET R_STATUS = 'I'
	WHERE UL_REV < ( 
		SELECT MAX(UL_REV) FROM SN_UPPER_LEVEL B 
		WHERE SN_UPPER_LEVEL.ULSN = B.ULSN
		AND SN_UPPER_LEVEL.BUSINESS_UNIT = B.BUSINESS_UNIT
	)

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
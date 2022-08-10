/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Riley
       date: 08/10/2022
   versions: 10.0.0.17
      issue: TWJ-8331
       desc: Add Values to SN_TRANS_SPEC_INST_REL.ORG_BUSINESS_UNIT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
SELECT @filename = 'm220810b'

EXECUTE @res = update_BEGIN_step @p_update_filename = @filename, @p_version = '10.0.0.17';
IF @res = 1
BEGIN
	PRINT 'skipped ' + @filename 
	RETURN
END
Else
BEGIN
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
	
	UPDATE SN_TRANS_SPEC_INST_REL SET ORG_BUSINESS_UNIT = (SELECT SN.BUSINESS_UNIT FROM SN_TRANS_SPEC_INST_REL SN WHERE SN.SN_TRANS_SPEC_INST_REL_PK = SN_TRANS_SPEC_INST_REL.SN_TRANS_SPEC_INST_REL_PK)

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_END_step @p_update_filename = @filename;
END
GO

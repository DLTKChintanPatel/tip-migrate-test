/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Riley
       date: 08/10/2022
   versions: 10.0.0.17
      issue: TWJ-8331
       desc: Add ORG_BUSINESS_UNIT to SN_TRANS_SPEC_INST_REL
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
SELECT @filename = 'm220810a'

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
	
	set @ex = dbo.columnExists('SN_TRANS_SPEC_INST_REL', 'ORG_BUSINESS_UNIT');
	if @ex < 1
	begin
		ALTER TABLE SN_TRANS_SPEC_INST_REL ADD ORG_BUSINESS_UNIT nvarchar(3);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
	EXECUTE update_END_step @p_update_filename = @filename;
END
GO

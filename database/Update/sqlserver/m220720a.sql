/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Riley
       date: 07/20/2022
   versions: 10.0.0.17
      issue: TWJ-8006
       desc: Adding Business Unit to CA_ASSOCIATED_PARTS Join
*/

DECLARE @filename varchar(10)
select @filename = 'm220720a'
DECLARE @res int

DECLARE @cnt int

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
	UPDATE Q_JOIN SET JOIN_TEXT = 'LEFT JOIN CA_ASSOCIATED_PARTS ON (CORRECT.CASN = CA_ASSOCIATED_PARTS.CASN AND CORRECT.BUSINESS_UNIT = CA_ASSOCIATED_PARTS.BUSINESS_UNIT)' WHERE JOIN_TABLE = 'CORRECT' AND Q_TYPE = 'CA' AND JOIN_TEXT = 'LEFT JOIN CA_ASSOCIATED_PARTS ON (CORRECT.CASN = CA_ASSOCIATED_PARTS.CASN)';
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
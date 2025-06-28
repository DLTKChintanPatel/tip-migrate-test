/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 10/10/2023
   versions: 10.17.1
      issue: 2019372
       desc: Setting index for CM_RECORD_HIST and CA_SUPREC_POP_HEADER_AUDIT table.
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm231010j'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.17.1';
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

    -- CM_RECORD_HIST table
    SET @ex = dbo.indexExists('CM_RECORD_HIST', 'CM_RECORD_HIST001');
    IF @ex < 1
    BEGIN
        CREATE INDEX CM_RECORD_HIST001 ON CM_RECORD_HIST (CMSN, REVISION, BUSINESS_UNIT);
    END;

    -- CA_SUPREC_POP_HEADER_AUDIT table
    SET @ex = dbo.indexExists('CA_SUPREC_POP_HEADER_AUDIT', 'CA_SUPREC_POP_HEADER_AUDIT1');
    IF @ex < 1
    BEGIN
        CREATE unique INDEX CA_SUPREC_POP_HEADER_AUDIT1 ON CA_SUPREC_POP_HEADER_AUDIT (CASN, CA_LETTER, REVISION, BUSINESS_UNIT);
    END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/24/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Create index for tables Q_SAVED_QUERY_SEC_GRP_REL and RI_CUSTOM_DATA
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211124i'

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
	
	SET @ex = dbo.indexExists('Q_SAVED_QUERY_SEC_GRP_REL', 'Q_SAVED_QUERY_SEC_GRP_REL001');
	IF @ex < 1
	BEGIN
		CREATE INDEX Q_SAVED_QUERY_SEC_GRP_REL001 ON Q_SAVED_QUERY_SEC_GRP_REL (Q_SAVED_QUERY_ID, AC_SECURITY_GROUP_PK);
	END;
	
	SET @ex = dbo.indexExists('RI_CUSTOM_DATA', 'RI_CUSTOM_DATA001');
	IF @ex < 1
	BEGIN
		CREATE INDEX RI_CUSTOM_DATA001 ON RI_CUSTOM_DATA (BUSINESS_UNIT, RISN, ELEMENT_ID, REVISION);
	END;
    
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
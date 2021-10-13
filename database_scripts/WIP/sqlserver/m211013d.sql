/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 10/13/2021
   versions: 10.0.0.16
      issue: TWJ-5830
       desc: Add new column CM_ENG_CHNG_REQ_REL_PK in CM_CUSTOM_DATA table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211013d'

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

    SET @ex = dbo.columnExists('CM_CUSTOM_DATA', 'CM_ENG_CHNG_REQ_REL_PK');
    IF @ex < 1
    BEGIN
      ALTER TABLE CM_CUSTOM_DATA ADD CM_ENG_CHNG_REQ_REL_PK NUMERIC(10, 0) NULL;
    END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/14/2021
   versions: 10.0.0.16
      issue: TWJ-6426
       desc: Update CA_TYPE_EXT, CA_TYPE_EXT_HIST set FORCE_ACTION_DUE_DATE to F for NULL data
			 Update CA_TYPE_EXT, CA_TYPE_EXT_HIST modify FORCE_ACTION_DUE_DATE to NOT NULL
*/

DECLARE @filename varchar(10)
select @filename = 'm211214a'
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
	--CA_TYPE_EXT
	SET @ex = dbo.columnExists('CA_TYPE_EXT', 'FORCE_ACTION_DUE_DATE');
	IF @ex > 0
	BEGIN
		UPDATE CA_TYPE_EXT SET FORCE_ACTION_DUE_DATE = 'F' WHERE FORCE_ACTION_DUE_DATE IS NULL;
	END;
	
	SET @ex = dbo.columnExists('CA_TYPE_EXT', 'FORCE_ACTION_DUE_DATE');
	IF @ex > 0
	BEGIN			
		ALTER TABLE CA_TYPE_EXT ALTER COLUMN FORCE_ACTION_DUE_DATE NVARCHAR(1) NOT NULL;
	END;
	
	--CA_TYPE_EXT_HIST
	SET @ex = dbo.columnExists('CA_TYPE_EXT_HIST', 'FORCE_ACTION_DUE_DATE');
	IF @ex > 0
	BEGIN
		UPDATE CA_TYPE_EXT_HIST SET FORCE_ACTION_DUE_DATE = 'F' WHERE FORCE_ACTION_DUE_DATE IS NULL;
	END;
	
	SET @ex = dbo.columnExists('CA_TYPE_EXT_HIST', 'FORCE_ACTION_DUE_DATE');
	IF @ex > 0
	BEGIN			
		ALTER TABLE CA_TYPE_EXT_HIST ALTER COLUMN FORCE_ACTION_DUE_DATE NVARCHAR(1) NOT NULL;
	END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
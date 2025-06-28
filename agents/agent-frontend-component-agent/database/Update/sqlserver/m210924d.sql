/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/24/2021
   versions: 10.0.0.16
      issue: TWJ-4547
       desc: Alter the colums CONDITIONAL_FORMAT_ID in CONDITIONAL_FORMAT table as not null
*/

DECLARE @filename varchar(10)
select @filename = 'm210924d'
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
	SET @ex = dbo.columnExists('CONDITIONAL_FORMAT', 'CONDITIONAL_FORMAT_ID');
	IF @ex > 0
	BEGIN			
		ALTER TABLE CONDITIONAL_FORMAT ALTER COLUMN CONDITIONAL_FORMAT_ID NUMERIC(10, 0) NOT NULL;
	END;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Chintan
       date: 09/02/2021
   versions: 10.0.0.16
      issue: TWJ-5892
       desc: Updated Default value of SOFTWARE_TYPE in STG_BOM_LOWER 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm210902d'
DECLARE @ex int
DECLARE @cname  NVARCHAR(128);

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

	set @ex = dbo.columnExists('STG_BOM_LOWER', 'SOFTWARE_TYPE');
	if @ex > 0
	begin
		-- DELETE THE CONSTRAINT FIRST  -BEGINS
		DECLARE constraint_cur CURSOR
		FOR SELECT NAME constraint_name
		FROM SYS.DEFAULT_CONSTRAINTS 
		WHERE PARENT_OBJECT_ID = OBJECT_ID(N'STG_BOM_LOWER')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
		WHERE NAME = N'SOFTWARE_TYPE'
		AND object_id = OBJECT_ID(N'STG_BOM_LOWER'));
			
		OPEN constraint_cur;

		FETCH NEXT FROM constraint_cur INTO @cname;

		WHILE @@FETCH_STATUS = 0
		BEGIN
		EXEC('ALTER TABLE STG_BOM_LOWER DROP CONSTRAINT ' + @cname);

		FETCH NEXT FROM constraint_cur INTO @cname;
		END;

		CLOSE constraint_cur;
		DEALLOCATE constraint_cur;
		SET @cname = NULL
		-- DELETE THE CONSTRAINT FIRST  -ENDS

		ALTER TABLE STG_BOM_LOWER ADD DEFAULT('N') FOR SOFTWARE_TYPE;
	
	end;

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

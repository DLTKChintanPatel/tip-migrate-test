/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 12/09/2022
   versions: 10.0.0.17
      issue: TWJ-7773
       desc: Change BOM_CONFIG_ID DataType in STG_BOM_UPPER and SN_BOM_UPPER tables.
 
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
DECLARE @ex2 int
DECLARE @cname  NVARCHAR(128);
DECLARE @iname  NVARCHAR(128);
select @filename = 'm220329b'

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
	set @ex = dbo.columnExists('STG_BOM_UPPER', 'BOM_CONFIG_ID');
	if @ex > 0
	begin
		-- DELETE THE CONSTRAINT FIRST  -BEGINS
		DECLARE constraint_cur CURSOR
		FOR SELECT NAME constraint_name
		FROM SYS.DEFAULT_CONSTRAINTS 
		WHERE PARENT_OBJECT_ID = OBJECT_ID(N'STG_BOM_UPPER')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
		WHERE NAME = N'BOM_CONFIG_ID'
		AND object_id = OBJECT_ID(N'STG_BOM_UPPER'));
			
		OPEN constraint_cur;

		FETCH NEXT FROM constraint_cur INTO @cname;

		WHILE @@FETCH_STATUS = 0
		BEGIN
		EXEC('ALTER TABLE STG_BOM_UPPER DROP CONSTRAINT ' + @cname);

		FETCH NEXT FROM constraint_cur INTO @cname;
		END;

		CLOSE constraint_cur;
		DEALLOCATE constraint_cur;
		SET @cname = NULL
		-- DELETE THE CONSTRAINT FIRST  -ENDS

		-- DELETE THE INDEXES FIRST  -BEGINS
		
		DECLARE index_cur CURSOR
		FOR SELECT IND.NAME index_name
		FROM SYS.INDEXES AS IND 
			INNER JOIN SYS.INDEX_COLUMNS AS IC
				ON IND.OBJECT_ID = IC.OBJECT_ID AND IND.INDEX_ID = IC.INDEX_ID  
			WHERE COL_NAME(IC.OBJECT_ID,IC.COLUMN_ID) = 'BOM_CONFIG_ID'  
			AND IND.OBJECT_ID = OBJECT_ID(N'STG_BOM_UPPER');
			
		OPEN index_cur;

		FETCH NEXT FROM index_cur INTO @iname;

		WHILE @@FETCH_STATUS = 0
		BEGIN
		EXEC('DROP INDEX ' + @iname + ' ON STG_BOM_UPPER');

		FETCH NEXT FROM index_cur INTO @iname;
		END;

		CLOSE index_cur;
		DEALLOCATE index_cur;
		SET @iname = NULL
		-- DELETE THE INDEXES FIRST  -ENDS

		ALTER TABLE STG_BOM_UPPER ALTER COLUMN BOM_CONFIG_ID NVARCHAR(20);
	end;
	
	
	set @ex = dbo.columnExists('SN_BOM_UPPER', 'BOM_CONFIG_ID');
	if @ex > 0
	begin
		-- DELETE THE CONSTRAINT FIRST  -BEGINS
		DECLARE constraint_cur CURSOR
		FOR SELECT NAME constraint_name
		FROM SYS.DEFAULT_CONSTRAINTS 
		WHERE PARENT_OBJECT_ID = OBJECT_ID(N'SN_BOM_UPPER')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
		WHERE NAME = N'BOM_CONFIG_ID'
		AND object_id = OBJECT_ID(N'SN_BOM_UPPER'));
			
		OPEN constraint_cur;

		FETCH NEXT FROM constraint_cur INTO @cname;

		WHILE @@FETCH_STATUS = 0
		BEGIN
		EXEC('ALTER TABLE SN_BOM_UPPER DROP CONSTRAINT ' + @cname);

		FETCH NEXT FROM constraint_cur INTO @cname;
		END;

		CLOSE constraint_cur;
		DEALLOCATE constraint_cur;
		SET @cname = NULL
		-- DELETE THE CONSTRAINT FIRST  -ENDS

		-- DELETE THE INDEXES FIRST  -BEGINS
		
		DECLARE index_cur CURSOR
		FOR SELECT IND.NAME index_name
		FROM SYS.INDEXES AS IND 
			INNER JOIN SYS.INDEX_COLUMNS AS IC
				ON IND.OBJECT_ID = IC.OBJECT_ID AND IND.INDEX_ID = IC.INDEX_ID  
			WHERE COL_NAME(IC.OBJECT_ID,IC.COLUMN_ID) = 'BOM_CONFIG_ID'  
			AND IND.OBJECT_ID = OBJECT_ID(N'SN_BOM_UPPER');
			
		OPEN index_cur;

		FETCH NEXT FROM index_cur INTO @iname;

		WHILE @@FETCH_STATUS = 0
		BEGIN
		EXEC('DROP INDEX ' + @iname + ' ON SN_BOM_UPPER');

		FETCH NEXT FROM index_cur INTO @iname;
		END;

		CLOSE index_cur;
		DEALLOCATE index_cur;
		SET @iname = NULL
		-- DELETE THE INDEXES FIRST  -ENDS

		ALTER TABLE SN_BOM_UPPER ALTER COLUMN BOM_CONFIG_ID NVARCHAR(20);
		
		set @ex2 = dbo.indexExists('SN_BOM_UPPER', 'SN_BOM_UPPER003');
        if @ex2 < 1
        begin
            CREATE INDEX SN_BOM_UPPER003 ON SN_BOM_UPPER (UL_PART_NUMBER, UL_PART_REV, WORK_ORDER, BOM_CONFIG_ID, BUSINESS_UNIT);
        end;
	end;
 
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
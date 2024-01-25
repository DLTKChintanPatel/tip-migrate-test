/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/06/2021
   versions: WEB
      issue: TWJ-5802
       desc: Drop RSK_TYPE.SPECIFIED_RPN, RSK_TYPE_HIST.SPECIFIED_RPN and AC_IDS_BUM_AUDIT_EXT.RSK_ACCESS
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211206c'
DECLARE @cname  NVARCHAR(128);
DECLARE @iname  NVARCHAR(128);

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
    set @ex = dbo.columnExists('RSK_TYPE', 'SPECIFIED_RPN');
	if @ex > 0
	begin
		-- DELETE THE CONSTRAINT FIRST  -BEGINS
		DECLARE constraint_cur CURSOR
		FOR SELECT NAME constraint_name
		FROM SYS.DEFAULT_CONSTRAINTS 
		WHERE PARENT_OBJECT_ID = OBJECT_ID(N'RSK_TYPE')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
		WHERE NAME = N'SPECIFIED_RPN'
		AND object_id = OBJECT_ID(N'RSK_TYPE'));
			
		OPEN constraint_cur;

		FETCH NEXT FROM constraint_cur INTO @cname;

		WHILE @@FETCH_STATUS = 0
		BEGIN
		EXEC('ALTER TABLE RSK_TYPE DROP CONSTRAINT ' + @cname);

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
			WHERE COL_NAME(IC.OBJECT_ID,IC.COLUMN_ID) = 'SPECIFIED_RPN'  
			AND IND.OBJECT_ID = OBJECT_ID(N'RSK_TYPE');
			
		OPEN index_cur;

		FETCH NEXT FROM index_cur INTO @iname;

		WHILE @@FETCH_STATUS = 0
		BEGIN
		EXEC('DROP INDEX ' + @iname + ' ON RSK_TYPE');

		FETCH NEXT FROM index_cur INTO @iname;
		END;

		CLOSE index_cur;
		DEALLOCATE index_cur;
		SET @iname = NULL
		-- DELETE THE INDEXES FIRST  -ENDS

		ALTER TABLE RSK_TYPE DROP COLUMN SPECIFIED_RPN;
	end;

    set @ex = dbo.columnExists('RSK_TYPE_HIST', 'SPECIFIED_RPN');
	if @ex > 0
	begin
		-- DELETE THE CONSTRAINT FIRST  -BEGINS
		DECLARE constraint_cur CURSOR
		FOR SELECT NAME constraint_name
		FROM SYS.DEFAULT_CONSTRAINTS 
		WHERE PARENT_OBJECT_ID = OBJECT_ID(N'RSK_TYPE_HIST')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
		WHERE NAME = N'SPECIFIED_RPN'
		AND object_id = OBJECT_ID(N'RSK_TYPE_HIST'));
			
		OPEN constraint_cur;

		FETCH NEXT FROM constraint_cur INTO @cname;

		WHILE @@FETCH_STATUS = 0
		BEGIN
		EXEC('ALTER TABLE RSK_TYPE_HIST DROP CONSTRAINT ' + @cname);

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
			WHERE COL_NAME(IC.OBJECT_ID,IC.COLUMN_ID) = 'SPECIFIED_RPN'  
			AND IND.OBJECT_ID = OBJECT_ID(N'RSK_TYPE_HIST');
			
		OPEN index_cur;

		FETCH NEXT FROM index_cur INTO @iname;

		WHILE @@FETCH_STATUS = 0
		BEGIN
		EXEC('DROP INDEX ' + @iname + ' ON RSK_TYPE_HIST');

		FETCH NEXT FROM index_cur INTO @iname;
		END;

		CLOSE index_cur;
		DEALLOCATE index_cur;
		SET @iname = NULL
		-- DELETE THE INDEXES FIRST  -ENDS

		ALTER TABLE RSK_TYPE_HIST DROP COLUMN SPECIFIED_RPN;
	end;

	set @ex = dbo.columnExists('AC_IDS_BUM_AUDIT_EXT', 'RSK_ACCESS');
	if @ex > 0
	begin
		-- DELETE THE CONSTRAINT FIRST  -BEGINS
		DECLARE constraint_cur CURSOR
		FOR SELECT NAME constraint_name
		FROM SYS.DEFAULT_CONSTRAINTS 
		WHERE PARENT_OBJECT_ID = OBJECT_ID(N'AC_IDS_BUM_AUDIT_EXT')
		AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
		WHERE NAME = N'RSK_ACCESS'
		AND object_id = OBJECT_ID(N'AC_IDS_BUM_AUDIT_EXT'));
			
		OPEN constraint_cur;

		FETCH NEXT FROM constraint_cur INTO @cname;

		WHILE @@FETCH_STATUS = 0
		BEGIN
		EXEC('ALTER TABLE AC_IDS_BUM_AUDIT_EXT DROP CONSTRAINT ' + @cname);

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
			WHERE COL_NAME(IC.OBJECT_ID,IC.COLUMN_ID) = 'RSK_ACCESS'  
			AND IND.OBJECT_ID = OBJECT_ID(N'AC_IDS_BUM_AUDIT_EXT');
			
		OPEN index_cur;

		FETCH NEXT FROM index_cur INTO @iname;

		WHILE @@FETCH_STATUS = 0
		BEGIN
		EXEC('DROP INDEX ' + @iname + ' ON AC_IDS_BUM_AUDIT_EXT');

		FETCH NEXT FROM index_cur INTO @iname;
		END;

		CLOSE index_cur;
		DEALLOCATE index_cur;
		SET @iname = NULL
		-- DELETE THE INDEXES FIRST  -ENDS

		ALTER TABLE AC_IDS_BUM_AUDIT_EXT DROP COLUMN RSK_ACCESS;
	end;
	
    
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

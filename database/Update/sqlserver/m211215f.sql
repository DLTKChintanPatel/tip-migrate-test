/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/15/2021
   versions: WEB
      issue: TWJ-2109
       desc: Drop DEFAULT_CONTAIN_DAYS, DFLT_EFFECTIVENESS_DAYS, DFLT_FOLLOWUP_DAYS, DFLT_RESP_DAYS, DISCREPANCY_DESC, DISCREPANCY_DESC_TABLE, 
	   		ESC_NOTIFY_WFL, ESC_OVERDUE_WFL,FLW_ASSIGNMNT, FLW_ASSIGNMNT_CC,  FOLLOW_UP_DESC, FOLLOW_UP_DESC_TABLE, PRIORITY_VALIDATE, 
			REQ_APPR_REJECT_COMMENT, REQ_APPR_REJECT_REASON, TYPE_DIS_POPUP, TYPE_FLW_POPUP, TYPE_RSK_POPUP, USE_DATE_EFFECTIVENSS_DUE, 
			WAIT_CLS_ASSIGNMNT_CC, WCA_ASSIGNMNT columns from RSK_TYPE and RSK_TYPE_HIST table
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211215f'
DECLARE @deleteTable varchar(30)
DECLARE @deleteCol varchar(30)
DECLARE @cname varchar(30)
DECLARE @iname varchar(30)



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

	declare @ids table(idx int identity(1,1), id int, table_name varchar(30), column_name varchar(30))
	insert into @ids (table_name, column_name)
		VALUES ('RSK_TYPE', 'DEFAULT_CONTAIN_DAYS'),
			('RSK_TYPE_HIST', 'DEFAULT_CONTAIN_DAYS'),
			('RSK_TYPE', 'DFLT_EFFECTIVENESS_DAYS'),
			('RSK_TYPE_HIST', 'DFLT_EFFECTIVENESS_DAYS'),
			('RSK_TYPE', 'DFLT_FOLLOWUP_DAYS'),
			('RSK_TYPE_HIST', 'DFLT_FOLLOWUP_DAYS'),
			('RSK_TYPE', 'DFLT_RESP_DAYS'),
			('RSK_TYPE_HIST', 'DFLT_RESP_DAYS'),
			('RSK_TYPE', 'DISCREPANCY_DESC'),
			('RSK_TYPE_HIST', 'DISCREPANCY_DESC'),
			('RSK_TYPE', 'DISCREPANCY_DESC_TABLE'),
			('RSK_TYPE_HIST', 'DISCREPANCY_DESC_TABLE'),
			('RSK_TYPE', 'ESC_NOTIFY_WFL'),
			('RSK_TYPE_HIST', 'ESC_NOTIFY_WFL'),
			('RSK_TYPE', 'ESC_OVERDUE_WFL'),
			('RSK_TYPE_HIST', 'ESC_OVERDUE_WFL'),
			('RSK_TYPE', 'FLW_ASSIGNMNT'),
			('RSK_TYPE_HIST', 'FLW_ASSIGNMNT'),
			('RSK_TYPE', 'FLW_ASSIGNMNT_CC'),
			('RSK_TYPE_HIST', 'FLW_ASSIGNMNT_CC'),
			('RSK_TYPE', 'FOLLOW_UP_DESC'),
			('RSK_TYPE_HIST', 'FOLLOW_UP_DESC'),
			('RSK_TYPE', 'FOLLOW_UP_DESC_TABLE'),
			('RSK_TYPE_HIST', 'FOLLOW_UP_DESC_TABLE'),
			('RSK_TYPE', 'PRIORITY_VALIDATE'),
			('RSK_TYPE_HIST', 'PRIORITY_VALIDATE'),
			('RSK_TYPE', 'REQ_APPR_REJECT_COMMENT'),
			('RSK_TYPE_HIST', 'REQ_APPR_REJECT_COMMENT'),
			('RSK_TYPE', 'REQ_APPR_REJECT_REASON'),
			('RSK_TYPE_HIST', 'REQ_APPR_REJECT_REASON'),
			('RSK_TYPE', 'TYPE_DIS_POPUP'),
			('RSK_TYPE_HIST', 'TYPE_DIS_POPUP'),
			('RSK_TYPE', 'TYPE_FLW_POPUP'),
			('RSK_TYPE_HIST', 'TYPE_FLW_POPUP'),
			('RSK_TYPE', 'TYPE_RSK_POPUP'),
			('RSK_TYPE_HIST', 'TYPE_RSK_POPUP'),
			('RSK_TYPE', 'USE_DATE_EFFECTIVENSS_DUE'),
			('RSK_TYPE_HIST', 'USE_DATE_EFFECTIVENSS_DUE'),
			('RSK_TYPE', 'WAIT_CLS_ASSIGNMNT_CC'),
			('RSK_TYPE_HIST', 'WAIT_CLS_ASSIGNMNT_CC'),
			('RSK_TYPE', 'WCA_ASSIGNMNT'),
			('RSK_TYPE_HIST', 'WCA_ASSIGNMNT')

    
	declare @i int
	set @i = 1;
	while @i <= 42
	begin
		SELECT @deleteTable=table_name, @deleteCol=column_name FROM @ids where idx = @i
		
		set @ex = dbo.columnExists(@deleteTable, @deleteCol);
		if @ex > 0
		begin
			-- DELETE THE CONSTRAINT FIRST  -BEGINS
			DECLARE constraint_cur CURSOR
			FOR SELECT NAME constraint_name
			FROM SYS.DEFAULT_CONSTRAINTS 
			WHERE PARENT_OBJECT_ID = OBJECT_ID(N''+@deleteTable)
			AND PARENT_COLUMN_ID = (SELECT column_id FROM sys.columns
			WHERE NAME = N''+@deleteCol
			AND object_id = OBJECT_ID(N''+@deleteTable));
				
			OPEN constraint_cur;
		
			FETCH NEXT FROM constraint_cur INTO @cname;
		
			WHILE @@FETCH_STATUS = 0
			BEGIN
			EXEC('ALTER TABLE '+@deleteTable+' DROP CONSTRAINT ' + @cname);
		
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
				WHERE COL_NAME(IC.OBJECT_ID,IC.COLUMN_ID) = @deleteCol  
				AND IND.OBJECT_ID = OBJECT_ID(N''+@deleteTable);
				
			OPEN index_cur;
		
			FETCH NEXT FROM index_cur INTO @iname;
		
			WHILE @@FETCH_STATUS = 0
			BEGIN
			EXEC('DROP INDEX ' + @iname + ' ON '+@deleteTable);
		
			FETCH NEXT FROM index_cur INTO @iname;
			END;
		
			CLOSE index_cur;
			DEALLOCATE index_cur;
			SET @iname = NULL
			-- DELETE THE INDEXES FIRST  -ENDS
		
			EXEC('ALTER TABLE ' + @deleteTable + ' DROP COLUMN ' + @deleteCol);
		end;
		set @i = @i + 1;
	end;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

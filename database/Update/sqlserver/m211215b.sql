/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/15/2021
   versions: WEB
      issue: TWJ-2109
       desc: Drop unnecessary Columns that exist in database but does not exist in hbm
        Update length of alternate and tool family column in several tables
        Make columns not null that are not null in database but null in hbm

*/

DECLARE @filename varchar(10)
DECLARE @deleteTable varchar(30)
DECLARE @deleteCol varchar(30)
DECLARE @cname varchar(30)
DECLARE @iname varchar(30)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211215b'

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
      VALUES ('G_ITEM_MASTER', 'MINIMUM_DESIGN_REVISION'),
          ('CA_TYPE', 'AUTO_ASSIGN_TASKPLAN_WFL'),
          ('CA_TYPE_HIST', 'AUTO_ASSIGN_TASKPLAN_WFL'),
          ('IP_COMM_CRIT', 'ALPHA_NUMERIC_TARGET'),
          ('IP_COMM_CRIT_HIST', 'ALPHA_NUMERIC_TARGET'),
          ('IP_COMM_CRIT', 'VALIDATE_ALPHANUM_VAL'),
          ('IP_COMM_CRIT_HIST', 'VALIDATE_ALPHANUM_VAL'),
          ('IP_CRITERIA', 'APPROVAL_GROUP'),
          ('IP_CRITERIA_HIST', 'APPROVAL_GROUP')
      
  declare @i int
  set @i = 1;
  while @i <= 9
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

  set @ex = dbo.columnExists('CM_RECORD', 'ALTERNATE');
  if @ex = 1
  Begin
      ALTER TABLE CM_RECORD ALTER COLUMN ALTERNATE NVARCHAR(60);
  End;

  set @ex = dbo.columnExists('CM_RECORD', 'REASON_CHANGE_MTSN');
  if @ex > 0
  begin
    ALTER TABLE CM_RECORD ALTER COLUMN REASON_CHANGE_MTSN NUMERIC(10, 0) NOT NULL;
  end;

  set @ex = dbo.columnExists('CM_RECORD_HIST', 'ALTERNATE');
  if @ex = 1
  Begin
      ALTER TABLE CM_RECORD_HIST ALTER COLUMN ALTERNATE NVARCHAR(60);
  End;

  set @ex = dbo.columnExists('CM_RECORD_HIST', 'REASON_CHANGE_MTSN');
  if @ex > 0
  begin
    ALTER TABLE CM_RECORD_HIST ALTER COLUMN REASON_CHANGE_MTSN NUMERIC(10, 0) NOT NULL;
  end;

  set @ex = dbo.columnExists('G_ITEM_MASTER_INT_CONTROL', 'LIFE_LIMITED');
  if @ex > 0
  begin
    ALTER TABLE G_ITEM_MASTER_INT_CONTROL ALTER COLUMN LIFE_LIMITED NVARCHAR(1) NOT NULL;
  end;

  IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'G_ITEM_MASTER_INT_CONTROL'
      AND column_name = 'LIFE_LIMITED' AND column_default is NULL)
      ALTER TABLE G_ITEM_MASTER_INT_CONTROL ADD DEFAULT 'F' FOR LIFE_LIMITED;

  set @ex = dbo.columnExists('GT_MASTER', 'TOOL_FAMILY');
  if @ex = 1
  Begin
      ALTER TABLE GT_MASTER ALTER COLUMN TOOL_FAMILY NVARCHAR(80);
  End;

  set @ex = dbo.columnExists('GT_MASTER_HIST', 'TOOL_FAMILY');
  if @ex = 1
  Begin
      ALTER TABLE GT_MASTER_HIST ALTER COLUMN TOOL_FAMILY NVARCHAR(80);
  End;

  set @ex = dbo.columnExists('GT_RR_HEADER', 'TOOL_FAMILY');
  if @ex = 1
  Begin
      ALTER TABLE GT_RR_HEADER ALTER COLUMN TOOL_FAMILY NVARCHAR(80);
  End;

  set @ex = dbo.indexExists('GT_TOOL_FAMILY', 'GT_TOOL_FAMILY001');
  if @ex > 0
  begin
    DROP INDEX GT_TOOL_FAMILY.GT_TOOL_FAMILY001;
  end

  set @ex = dbo.columnExists('GT_TOOL_FAMILY', 'TOOL_FAMILY');
  if @ex = 1
  Begin
      ALTER TABLE GT_TOOL_FAMILY ALTER COLUMN TOOL_FAMILY NVARCHAR(80);
  End;

  set @ex = dbo.columnExists('GT_TOOL_FAMILY', 'TOOL_FAMILY_DESC');
  if @ex = 1
  Begin
      ALTER TABLE GT_TOOL_FAMILY ALTER COLUMN TOOL_FAMILY_DESC NVARCHAR(120);
  End;

  set @ex = dbo.indexExists('GT_TOOL_FAMILY', 'GT_TOOL_FAMILY001');
  if @ex < 1
  begin
    CREATE UNIQUE INDEX GT_TOOL_FAMILY001 ON GT_TOOL_FAMILY (TOOL_FAMILY,REVISION,BUSINESS_UNIT);
  end

  set @ex = dbo.columnExists('GT_TYPE', 'TOOL_FAMILY');
  if @ex = 1
  Begin
      ALTER TABLE GT_TYPE ALTER COLUMN TOOL_FAMILY NVARCHAR(80);
  End;

  set @ex = dbo.columnExists('GT_TYPE_HIST', 'TOOL_FAMILY');
  if @ex = 1
  Begin
      ALTER TABLE GT_TYPE_HIST ALTER COLUMN TOOL_FAMILY NVARCHAR(80);
  End;

  set @ex = dbo.columnExists('RI_SETUP', 'LOCATION_ACCEPT_VALIDATE');
  if @ex = 1
  Begin
      ALTER TABLE RI_SETUP ALTER COLUMN LOCATION_ACCEPT_VALIDATE NVARCHAR(1) NULL;
  End;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
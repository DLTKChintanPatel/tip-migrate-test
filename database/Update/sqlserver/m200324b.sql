/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/24/2020
   versions: 10.0.0.11
      issue: TQ-1630
       desc: Modifying existing base tables and addign attachment functionality
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200324b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.11';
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
	set @ex = dbo.columnExists('STG_GT_CAL_RECORD', 'STG_GT_CAL_RECORD_PK');
    if @ex = 1
    begin
        EXEC sp_rename 'STG_GT_CAL_RECORD.STG_GT_CAL_RECORD_PK', 'STG_GT_CAL_RECORD_ID', 'COLUMN';
    end;
	
    set @ex = dbo.columnExists('STG_GT_CAL_RECORD', 'CAL_RECORD_MTSN');
    if @ex = 1
    begin
        ALTER TABLE STG_GT_CAL_RECORD DROP COLUMN  CAL_RECORD_MTSN;
    end;
   
   	set @ex = dbo.columnExists('STG_GT_CAL_RECORD', 'CAL_RECORD_MEMO_TEXT');
    if @ex < 1
    begin
        ALTER TABLE STG_GT_CAL_RECORD ADD CAL_RECORD_MEMO_TEXT NVARCHAR(MAX);
    end;
	
	-- DELETE THE CONSTRAINT FIRST  -BEGINS
		DECLARE @cname  NVARCHAR(128);
        DECLARE constraint_cur CURSOR
          FOR select D.NAME constraint_name
          FROM SYS.TABLES T
		  JOIN SYS.DEFAULT_CONSTRAINTS D ON D.PARENT_OBJECT_ID = T.OBJECT_ID
		  JOIN SYS.COLUMNS C ON C.OBJECT_ID = T.OBJECT_ID AND C.COLUMN_ID = D.PARENT_COLUMN_ID
		  WHERE T.NAME = 'STG_GT_CAL_RECORD'
		  AND C.NAME = 'ATTACHMENT_GRP';
              
        OPEN constraint_cur;
        
        FETCH NEXT FROM constraint_cur INTO @cname;
        
        WHILE @@FETCH_STATUS = 0
        BEGIN
          EXEC('ALTER TABLE STG_GT_CAL_RECORD DROP CONSTRAINT ' + @cname);
        
          FETCH NEXT FROM constraint_cur INTO @cname;
        END;
        
        CLOSE constraint_cur;
        DEALLOCATE constraint_cur;
    -- DELETE THE CONSTRAINT FIRST  -ENDS

	set @ex = dbo.columnExists('STG_GT_CAL_RECORD', 'ATTACHMENT_GRP');
    if @ex = 1
    begin
        ALTER TABLE STG_GT_CAL_RECORD DROP COLUMN  ATTACHMENT_GRP;
    end;
   
   	set @ex = dbo.columnExists('STG_GT_CAL_RECORD', 'ATTACHMENT_FILE_NAME');
    if @ex < 1
    begin
        ALTER TABLE STG_GT_CAL_RECORD ADD ATTACHMENT_FILE_NAME NVARCHAR(100) NULL;
    end;
   
   	set @ex = dbo.columnExists('STG_GT_CAL_RECORD', 'FILE_ATTACHMENT');
    if @ex < 1
    begin
        ALTER TABLE STG_GT_CAL_RECORD ADD FILE_ATTACHMENT varbinary(MAX) NULL;
    end;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go



/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 06/01/2022
   versions: 10.0.0.17
   issue: TWJ-8052
   desc: Increase ALTERNATE to 60 characters for RSK_RECORD_HIST,RSK_RECORD,FME_RECORD_HIST,FME_RECORD, 
		and Setting Not-null part Number into G_CHAR_MNGMNT_PART_NUM_REL.
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220601c'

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
        
		  set @ex = dbo.columnExists('RSK_RECORD', 'ALTERNATE');
		  if @ex = 1
		  Begin
			  ALTER TABLE RSK_RECORD ALTER COLUMN ALTERNATE NVARCHAR(60);
		  End;
		  
		  set @ex = dbo.columnExists('RSK_RECORD_HIST', 'ALTERNATE');
		  if @ex = 1
		  Begin
			  ALTER TABLE RSK_RECORD_HIST ALTER COLUMN ALTERNATE NVARCHAR(60);
		  End;
		  
		  set @ex = dbo.columnExists('FME_RECORD', 'ALTERNATE');
		  if @ex = 1
		  Begin
			  ALTER TABLE FME_RECORD ALTER COLUMN ALTERNATE NVARCHAR(60);
		  End;
		  
		  set @ex = dbo.columnExists('FME_RECORD_HIST', 'ALTERNATE');
		  if @ex = 1
		  Begin
			  ALTER TABLE FME_RECORD_HIST ALTER COLUMN ALTERNATE NVARCHAR(60);
		  End;
			
		  set @ex = dbo.columnExists('G_CHAR_MNGMNT_PART_NUM_REL', 'PART_NUMBER');
		  if @ex = 1
		  Begin
			 UPDATE G_CHAR_MNGMNT_PART_NUM_REL SET PART_NUMBER = 'N/A' where PART_NUMBER is null;
		  End;
		  
		  set @ex = dbo.indexExists('G_CHAR_MNGMNT_PART_NUM_REL', 'G_CHAR_MNGMNT_PART_NUM_REL001');
		  if @ex > 0
		  begin
			DROP INDEX G_CHAR_MNGMNT_PART_NUM_REL001 ON G_CHAR_MNGMNT_PART_NUM_REL;
		  end;

		  set @ex = dbo.columnExists('G_CHAR_MNGMNT_PART_NUM_REL', 'PART_NUMBER');
		  if @ex = 1
		  Begin
			  ALTER TABLE G_CHAR_MNGMNT_PART_NUM_REL ALTER COLUMN PART_NUMBER NVARCHAR(50) NOT NULL;
			  CREATE UNIQUE INDEX G_CHAR_MNGMNT_PART_NUM_REL001 ON G_CHAR_MNGMNT_PART_NUM_REL (PART_NUMBER, PART_REVISION, G_CHAR_MANAGEMENT_PK, BUSINESS_UNIT);
		  End;
		  
		  
        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go
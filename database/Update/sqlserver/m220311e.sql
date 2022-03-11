/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 03/11/2022
   versions: 10.0.0.17
      issue: TWJ-7641
       desc: Drop PART_NUMBER and PART_REVISION column from G_CHAR_MANAGEMENT and G_CHAR_MANAGEMENT_HIST table
             Drop index G_CHAR_MANAGEMENT001 and G_CHAR_MANAGEMENT_HIST001 from G_CHAR_MANAGEMENT and G_CHAR_MANAGEMENT_HIST table
             Create new index G_CHAR_MANAGEMENT001 and G_CHAR_MANAGEMENT_HIST001 in G_CHAR_MANAGEMENT and G_CHAR_MANAGEMENT_HIST table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220311e'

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
    set @ex = dbo.indexExists('G_CHAR_MANAGEMENT', 'G_CHAR_MANAGEMENT001');
    if @ex > 0
    begin
        DROP INDEX G_CHAR_MANAGEMENT001 ON G_CHAR_MANAGEMENT;
    end;
    set @ex = dbo.indexExists('G_CHAR_MANAGEMENT_HIST', 'G_CHAR_MANAGEMENT_HIST001');
    if @ex > 0
    begin
        DROP INDEX G_CHAR_MANAGEMENT_HIST001 ON G_CHAR_MANAGEMENT_HIST;
    end;

    set @ex = dbo.indexExists('G_CHAR_MANAGEMENT', 'G_CHAR_MANAGEMENT001');
    if @ex < 1
    begin
        CREATE UNIQUE INDEX G_CHAR_MANAGEMENT001 ON G_CHAR_MANAGEMENT (DRAWING_NO, DRAWING_REV, BUSINESS_UNIT);
    end;

    set @ex = dbo.indexExists('G_CHAR_MANAGEMENT_HIST', 'G_CHAR_MANAGEMENT_HIST001');
    if @ex < 1
    begin
        CREATE UNIQUE INDEX G_CHAR_MANAGEMENT_HIST001 ON G_CHAR_MANAGEMENT_HIST (DRAWING_NO, DRAWING_REV, BUSINESS_UNIT, REVISION);
    end;
    set @ex = dbo.columnExists('G_CHAR_MANAGEMENT', 'PART_NUMBER');
	if @ex > 0
	begin
		ALTER TABLE G_CHAR_MANAGEMENT DROP COLUMN PART_NUMBER;
	end;
    set @ex = dbo.columnExists('G_CHAR_MANAGEMENT_HIST', 'PART_NUMBER');
	if @ex > 0
	begin
		ALTER TABLE G_CHAR_MANAGEMENT_HIST DROP COLUMN PART_NUMBER;
	end;
	

	set @ex = dbo.columnExists('G_CHAR_MANAGEMENT', 'PART_REVISION');
	if @ex > 0
	begin
		ALTER TABLE G_CHAR_MANAGEMENT DROP COLUMN PART_REVISION;
	end;
    set @ex = dbo.columnExists('G_CHAR_MANAGEMENT_HIST', 'PART_REVISION');
	if @ex > 0
	begin
		ALTER TABLE G_CHAR_MANAGEMENT_HIST DROP COLUMN PART_REVISION;
	end;
    
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

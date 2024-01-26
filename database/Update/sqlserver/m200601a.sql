/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/01/2020
    versions: 10.0.0.13
      issue: TQ-2387
       desc: Modifying unique index of G_WAREHOUSE_ITEM_REL table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200601a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.13';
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
	set @ex = dbo.columnExists('G_WAREHOUSE_TO_ITEM_REL', 'HOST_ORGANIZATION');
	if @ex < 1
	BEGIN
  		ALTER TABLE G_WAREHOUSE_TO_ITEM_REL ADD HOST_ORGANIZATION NVARCHAR(10);
	End;
	set @ex = dbo.tableExists('G_WAREHOUSE_TO_ITEM_REL');
	if @ex = 1
	BEGIN
	  	IF EXISTS 
	  	(
	  		SELECT name from sys.indexes  
	  		WHERE name = 'G_WAREHOUSE_TO_ITEM_REL_PK'
	  	)   
		DROP INDEX G_WAREHOUSE_TO_ITEM_REL_PK ON G_WAREHOUSE_TO_ITEM_REL;
	
		CREATE UNIQUE INDEX G_WAREHOUSE_TO_ITEM_REL_PK ON G_WAREHOUSE_TO_ITEM_REL (BUSINESS_UNIT, WAREHOUSE, PART_NUMBER, HOST_ORGANIZATION);
	End;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
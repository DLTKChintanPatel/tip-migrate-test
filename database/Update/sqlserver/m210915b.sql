/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 09/15/2021
   versions: 10.0.0.16
      issue: TWJ-4719
       desc: Create new table G_ITEM_MASTER_REL_SEGMENT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210915b'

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


	set @ex = dbo.tableExists('G_ITEM_MASTER_REL_SEGMENT');
	if @ex < 1
	begin
		CREATE TABLE G_ITEM_MASTER_REL_SEGMENT (
			G_ITEM_MASTER_REL_SEGMENT_PK NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
			PART_NUMBER NVARCHAR(50) NOT NULL,
 			BUSINESS_UNIT NVARCHAR(3) NOT NULL,
			ELEMENT_ID NUMERIC(10, 0) NOT NULL,
 			ORIG_BUSINESS_UNIT NVARCHAR(3) NOT NULL,
			R_STATUS NVARCHAR(1) NOT NULL DEFAULT 'A',
			INTERVAL_HOURS NUMERIC(10, 0) NOT NULL DEFAULT 0,
			INTERVAL_HOURS_WARN NUMERIC(10, 0) NOT NULL DEFAULT 0,
			LIFE_LIMIT_HOURS NUMERIC(10, 0) NOT NULL DEFAULT 0,
			LIFE_HOURS_WARN NUMERIC(10, 0) NOT NULL DEFAULT 0,
			INTERVAL_USE NUMERIC(10, 0) NOT NULL DEFAULT 0,
			INTERVAL_USE_WARN NUMERIC(10, 0) NOT NULL DEFAULT 0,
			LIFE_LIMIT_USE NUMERIC(10, 0) NOT NULL DEFAULT 0,
			LIFE_USE_WARN NUMERIC(10, 0) NOT NULL DEFAULT 0,
			LIFE_USE NUMERIC(10, 0) NOT NULL DEFAULT 0,
			WHO_MODIFIED NVARCHAR(8) NOT NULL,
			DATE_MODIFIED DATETIME NOT NULL,
			CONSTRAINT G_ITEM_MASTER_REL_SEGMENT_PK PRIMARY KEY (G_ITEM_MASTER_REL_SEGMENT_PK)
		);
	end;

	set @ex = dbo.indexExists('G_ITEM_MASTER_REL_SEGMENT', 'G_ITEM_MASTER_REL_SEGMENT_PK001');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX "G_ITEM_MASTER_REL_SEGMENT_PK001" ON G_ITEM_MASTER_REL_SEGMENT (PART_NUMBER, BUSINESS_UNIT, ELEMENT_ID, ORIG_BUSINESS_UNIT);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
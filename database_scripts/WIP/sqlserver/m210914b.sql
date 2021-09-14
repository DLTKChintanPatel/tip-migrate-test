/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 09/14/2021
   versions: 10.0.0.16
      issue: TWJ-4719
       desc: Recreate G_ITEM_MASTER_INT_CONTROL with a proper IDENTITY column
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210914b'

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


	set @ex = dbo.tableExists('G_ITEM_MASTER_INT_CONTROL');
	if @ex < 1
	begin
		CREATE TABLE G_ITEM_MASTER_INT_CONTROL (
			G_ITEM_MASTER_INT_CONTROL_PK NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
			PART_NUMBER NVARCHAR(50) NOT NULL,
 			BUSINESS_UNIT NVARCHAR(3) NOT NULL,
			CONTROL_TYPE NVARCHAR(5) NOT NULL,
			INTERVAL NUMERIC(10, 0) NULL,
			WARN_AT NUMERIC(10, 0) NULL,
			LIFE_LIMITED NVARCHAR(1) NOT NULL,
			LIFE_LIMIT NUMERIC(10, 0) NULL,
			LIFE_LIMIT_WARN_AT NUMERIC(10, 0) NULL,
			CONSTRAINT G_ITEM_MASTER_INT_CONTROL_PK PRIMARY KEY (G_ITEM_MASTER_INT_CONTROL_PK)
		);
	end;

	set @ex = dbo.indexExists('G_ITEM_MASTER_INT_CONTROL', 'G_ITEM_MASTER_INT_CONTROL001');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX "G_ITEM_MASTER_INT_CONTROL001" ON "G_ITEM_MASTER_INT_CONTROL" ("PART_NUMBER", "BUSINESS_UNIT", "CONTROL_TYPE");
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 08/06/2024
   versions: 10.18.6
      issue: 2218607
       desc: New Table GT_CONSUMABLES
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm240806b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18.6';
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

	set @ex = dbo.tableExists('GT_CONSUMABLES');
	if @ex < 1
	begin
      CREATE TABLE GT_CONSUMABLES (
        ITEM_NUMBER nvarchar(20) NOT NULL,
        ITEM_DESC nvarchar(40),
        CATEGORY nvarchar(5),
        MANUFACTURER nvarchar(25),
        R_STATUS nvarchar(1) NOT NULL,
        COMMENTS_MTSN numeric(10,0),
        BUSINESS_UNIT nvarchar(3) NOT NULL,
        DATE_MODIFIED datetime,
        WHO_MODIFIED nvarchar(8),
        ATTACHMENT_GRP numeric(10,0) NOT NULL,
        COST numeric(15,4),
        GT_CONSUMABLES_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
        CONSTRAINT GT_CONSUMABLES_PK PRIMARY KEY (GT_CONSUMABLES_PK)
	);
	end;

	set @ex = dbo.indexExists('GT_CONSUMABLES', 'GT_CONSUMABLES001');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX GT_CONSUMABLES001 ON GT_CONSUMABLES (ITEM_NUMBER, BUSINESS_UNIT);
	end;


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
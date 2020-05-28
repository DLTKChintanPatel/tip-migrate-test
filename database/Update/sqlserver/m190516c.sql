/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Riley
       date: 05/16/2019
   versions: WEB
      issue: 
       desc: Adding who modified and date modified to Gt code maintenance screens
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190516c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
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
  if Not exists (select * from sysobjects where name = 'GT_STOCK_ROOM_EXT')
    CREATE TABLE GT_STOCK_ROOM_EXT (
	  STOCK_ROOM nvarchar(2) NOT NULL,
	  REVISED_BY nvarchar(8) NOT NULL,
	  DATE_REVISED datetime NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL
	);

  if Not exists (select * from sysobjects where name = 'GT_FED_SUPPLY_CODE_EXT')
    CREATE TABLE GT_FED_SUPPLY_CODE_EXT (
	  FED_SUPPLY_CODE nvarchar(8) NOT NULL,
	  REVISED_BY nvarchar(8) NOT NULL,
	  DATE_REVISED datetime NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL
	);

  if Not exists (select * from sysobjects where name = 'GT_REPAIR_EXT')
    CREATE TABLE GT_REPAIR_EXT (
	  REPAIR_SN numeric(10,0) NOT NULL,
	  REVISED_BY nvarchar(8) NOT NULL,
	  DATE_REVISED datetime NOT NULL,
	  BUSINESS_UNIT nvarchar(3) NOT NULL
	);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go 

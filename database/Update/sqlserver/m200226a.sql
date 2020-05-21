/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 02/26/2020
   versions: 10.0.0.11
      issue: TQ-1846
       desc: Create STG_RECEIVER_STOCK table
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200226a'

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
	
	if Not exists (select * from sysobjects where name = 'STG_RECEIVER_STOCK')
	  CREATE TABLE STG_RECEIVER_STOCK (
		STG_RECEIVER_STOCK_ID numeric(10,0) IDENTITY(1,1) NOT NULL,
		BUSINESS_UNIT nvarchar(3) NOT NULL,
		RECEIVER_NUM nvarchar(50) NOT NULL,
		QTY_STOCKED numeric(14,4) NOT NULL,
		TRANS_TYPE nvarchar(1) NOT NULL,
		R_STATUS nvarchar(1) DEFAULT ('A') NOT NULL,
		ERROR_CODE numeric(1,0),
		ERROR_MSG nvarchar(max),
		HOST_LAST_MODIFIED_DATE datetime,
		HOST_LAST_IMPORT_DATE datetime default (getdate()) not null,
		HOST_MRP_TYPE nvarchar(20) default ('TIPQA') not null,
		HOST_ORGANIZATION nvarchar(10)
	  );

	if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_RECEIVER_STOCK')
	  ALTER TABLE STG_RECEIVER_STOCK ADD CONSTRAINT STG_RECEIVER_STOCK_PK PRIMARY KEY (STG_RECEIVER_STOCK_ID);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go


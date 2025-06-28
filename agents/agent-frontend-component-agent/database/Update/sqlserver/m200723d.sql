/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 07/23/2020
   versions: 10.0.0.14
      issue: TWJ-362
       desc: Create STG_ALT_ITEM table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200723d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.14';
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
	set @ex = dbo.tableExists('STG_ALT_ITEM');
	if @ex < 1
	begin
		CREATE TABLE STG_ALT_ITEM (
			STG_ALT_ITEM_ID NUMERIC(10,0) IDENTITY (1,1) NOT NULL,
			BUSINESS_UNIT NVARCHAR(3) NOT NULL,
			R_STATUS NVARCHAR(1) DEFAULT 'A' NOT NULL,
			TRANS_TYPE NVARCHAR(1) DEFAULT 'A' NOT NULL,
			PART_NUMBER NVARCHAR(50) NOT NULL,
			ALT_PART_SEQ_NO NUMERIC(10,0) NOT NULL,
			PREFERRED_PART NVARCHAR(1) DEFAULT 'T' NOT NULL,
			SUPPLIER NVARCHAR(30) NULL,
			SUPPLIER_PART_NUMBER NVARCHAR(50) NULL,
			SUPPLIER_PART_REV NVARCHAR(10) NULL,
			MANUFACTURER NVARCHAR(25) NULL,
			MFG_PART_NUMBER NVARCHAR(50) NULL,
			MFG_PART_REV NVARCHAR(10) NULL,
			ERROR_CODE NUMERIC(1,0) NULL,
			ERROR_MSG NVARCHAR(MAX) NULL,
			HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE() NOT NULL,
			HOST_MRP_TYPE NVARCHAR(20) DEFAULT 'TIPQA' NOT NULL,
			HOST_LAST_MODIFIED_DATE DATETIME,
			HOST_ORGANIZATION NVARCHAR(10),
			CONSTRAINT STG_ALT_ITEM_ID PRIMARY KEY (STG_ALT_ITEM_ID)
		);
	end;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go



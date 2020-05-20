/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/24/2020
   versions: 10.0.0.11
      issue: TQ-1629
       desc: Create Gage agent's additional stage tables
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200324c'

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
	set @ex = dbo.tableExists('STG_GT_TST_STATION');
	if @ex < 1
	begin
		CREATE TABLE STG_GT_TST_STATION (
			STG_GT_TST_STATION_PK numeric(10,0) IDENTITY (1,1) NOT NULL,
			TOOL_NUM nvarchar(32)NOT NULL,
			SUB_TOOL_NUM nvarchar(32) NOT NULL,
			BUSINESS_UNIT nvarchar(3) NOT NULL,
			WHO_MODIFIED nvarchar(8) NULL,
			DATE_MODIFIED datetime NULL,
			REASON_MODIFIED nvarchar(1) NULL,
			R_STATUS nvarchar(1) DEFAULT 'A' NOT NULL,
			TRANS_TYPE nvarchar(1) DEFAULT 'A' NOT NULL,
			ERROR_CODE numeric(1,0) NULL,
			ERROR_MSG nvarchar(MAX)  NULL,
			HOST_LAST_IMPORT_DATE datetime NULL,
			HOST_MRP_TYPE nvarchar(20) DEFAULT 'TIPQA' NOT NULL,
			CONSTRAINT STG_GT_TST_STATION_PK PRIMARY KEY (STG_GT_TST_STATION_PK)
		);
	end;
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go



/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 01/30/2020
      issue: TQ-2013
       desc: new stating table for Receiver Dates subagent
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200131b'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.10';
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

	if Not exists (select * from sysobjects where name = 'STG_RECEIVER_DATES')
	 CREATE TABLE STG_RECEIVER_DATES (
		STG_RECEIVER_DATES_ID NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
		RECEIVER_NUM NVARCHAR(50) NOT NULL,
		BUSINESS_UNIT NVARCHAR(3) NOT NULL,
		DATE_ORG_PROMISED DATETIME,
		SCHEDULE_DATE DATETIME,
		LOT_QTY NUMERIC(14,4),
		R_STATUS NVARCHAR(1) NOT NULL DEFAULT 'A',
		ERROR_CODE NUMERIC(1,0),
		ERROR_MSG NVARCHAR(MAX),
		HOST_LAST_IMPORT_DATE DATETIME,
		SHIPMENT_NUM NUMERIC(10,0) NOT NULL
	);
	
	if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_RECEIVER_DATES')
	 ALTER TABLE STG_RECEIVER_DATES ADD CONSTRAINT STG_RECEIVER_DATES_PK PRIMARY KEY(STG_RECEIVER_DATES_ID);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

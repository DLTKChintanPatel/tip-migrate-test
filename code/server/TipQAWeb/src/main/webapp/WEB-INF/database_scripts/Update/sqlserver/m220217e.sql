/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 02/17/2022
   versions: 10.0.0.17
      issue: TWJ-6079
       desc: Create script for ACTION_ITEM table
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm220217e'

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
	
    if Not exists (select * from sysobjects where name = 'ACTION_ITEM')
        CREATE TABLE ACTION_ITEM (
            ACTION_ITEM_PK NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
            ACTION_ITEM_NUMBER NUMERIC(10, 0) NOT NULL,
            OPERATION_CODE NVARCHAR(15) NOT NULL,
            STEP_ORDER_SUB NUMERIC(10, 0) NOT NULL,
            STEP_ORDER NUMERIC(10, 0) NOT NULL,
            WORK_ORDER NVARCHAR(50) NOT NULL,
            BUSINESS_UNIT NVARCHAR(3) NOT NULL,
            STATUS NVARCHAR(5) NOT NULL,
            REVISION NUMERIC(10, 0) NOT NULL,
            REVISED_BY NVARCHAR(8) NOT NULL,
            DATE_CREATED DATETIME NOT NULL,
            DATE_REVISED DATETIME NOT NULL,
            AUTHOR NVARCHAR(8) NOT NULL,
            ACTION_ITEM_MTSN NUMERIC(10, 0),
            ACTION_ITEM_ATTACHMENT_GRP NUMERIC(10,0) NOT NULL,
            RESOLUTION_MTSN NUMERIC(10, 0),
            RESOLUTION_ATTACHMENT_GRP NUMERIC(10,0) NOT NULL,
            R_STATUS NVARCHAR(1) NOT NULL,
            SUMMARY NVARCHAR(MAX),
            DATE_RESOLVED DATETIME,
            RESOLVED_BY NVARCHAR(8),
            PROJECT NVARCHAR(50),
            CONTRACT NVARCHAR(130),
            CATEGORY NVARCHAR(30),
            ASSIGNED_TO NVARCHAR(8),
            CONSTRAINT ACTION_ITEM_PK PRIMARY KEY (ACTION_ITEM_PK)
        );

    if Not exists (select * from sys.indexes where name='ACTION_ITEM001' AND object_id = OBJECT_ID('ACTION_ITEM'))
        CREATE UNIQUE INDEX ACTION_ITEM001 ON ACTION_ITEM (ACTION_ITEM_NUMBER, WORK_ORDER, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB, REVISION, BUSINESS_UNIT);

    if Not exists (select * from sys.indexes where name='ACTION_ITEM002' AND object_id = OBJECT_ID('ACTION_ITEM'))
        CREATE INDEX ACTION_ITEM002 ON ACTION_ITEM (WORK_ORDER, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB, BUSINESS_UNIT);

    if Not exists (select * from sys.indexes where name='ACTION_ITEM003' AND object_id = OBJECT_ID('ACTION_ITEM'))
        CREATE INDEX ACTION_ITEM003 ON ACTION_ITEM (WORK_ORDER, BUSINESS_UNIT);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

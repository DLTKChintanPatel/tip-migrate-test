/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/08/2021
   versions: 10.0.0.16
      issue: TWJ-6080
       desc: Added new table EXTERNAL_CLOCK_DATA
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm211208b'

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
	
    SET @ex = dbo.tableExists('EXTERNAL_CLOCK_DATA');
    IF @ex < 1
    BEGIN
        CREATE TABLE EXTERNAL_CLOCK_DATA (
            LOGINID NVARCHAR(8) NOT NULL,
            BUSINESS_UNIT NVARCHAR(3) NOT NULL,
            TRANSACT_TYPE NVARCHAR(1) NOT NULL,
            TIME_CHARGE_TYPE NVARCHAR(1) NOT NULL,
            EVENT_OFFLINE NVARCHAR(1) NOT NULL,
            CLOCK_IN_OUT_TIME DATETIME NOT NULL,
            BU_TIME_ZONE NVARCHAR(35) DEFAULT 'UTC' NOT NULL,
            LABOR_TYPE NVARCHAR(3) NOT NULL,
            ORG_ID NVARCHAR(10) NULL,
            WORK_ORDER NVARCHAR(50) NULL,
            STEP_ORDER NUMERIC(10, 0) NULL,
            WORK_CENTER NVARCHAR(30) NULL,
            CLOCKED_OUT NVARCHAR(1) DEFAULT 'F' NOT NULL,
            EXTERNAL_CLOCK_DATA_PK NUMERIC(10, 0) IDENTITY (1, 1) NOT NULL,
            CONSTRAINT EXTERNAL_CLOCK_DATA_PK PRIMARY KEY (EXTERNAL_CLOCK_DATA_PK)
        );
    END;
    
    SET @ex = dbo.indexExists('EXTERNAL_CLOCK_DATA', 'EXTERNAL_CLOCK_DATA001');
    IF @ex < 1
    BEGIN
        CREATE INDEX EXTERNAL_CLOCK_DATA001 ON EXTERNAL_CLOCK_DATA (LOGINID, BUSINESS_UNIT);
    END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
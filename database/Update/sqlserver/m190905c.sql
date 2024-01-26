/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/05/2019
   versions: WEB
      issue: 
       desc: Add Personnel interface staging table
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190905c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.11';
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
  if Not exists (select * from sysobjects where name = 'STG_PERSONNEL')
    CREATE TABLE STG_PERSONNEL (
      STG_PERSONNEL_ID NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
      TM_AC_RECORD NVARCHAR(1) DEFAULT ('T') NOT NULL,
      R_STATUS NVARCHAR(1) DEFAULT ('A') NOT NULL,
      TRANS_TYPE NVARCHAR(1) NOT NULL,
      PERSONNEL_ID NVARCHAR(20),
      LOGINID NVARCHAR(8),
      LOGINID_ALIAS NVARCHAR(50),
      FIRSTNAME NVARCHAR(80),
      MIDDLE_INITIAL NVARCHAR(1),
      LASTNAME NVARCHAR(80),
      PHONE NVARCHAR(25),
      PHONE_EXTENSION NVARCHAR(10),
      EMAIL NVARCHAR(100),
      PERSONNEL_TYPE NVARCHAR(20),
      PERSONNEL_CLASS NVARCHAR(20),
      DATE_HIRED DATETIME,
      DATE_ASSIGNED DATETIME,
      INSP_STAMP_ID NVARCHAR(20),
      WORK_CENTER NVARCHAR(30),
      VALID_DL NVARCHAR(1) DEFAULT 'F' NOT NULL,
      DEV_PLAN_CREATED NVARCHAR(1) DEFAULT 'F' NOT NULL,
      DFLT_BUSINESS_UNIT NVARCHAR(3) NOT NULL,
      SHOW_STATUS NVARCHAR(1) DEFAULT 'F' NOT NULL,
      RECEIVE_AM_EMAIL NVARCHAR(1) DEFAULT 'F' NOT NULL,
      RECEIVE_CA_EMAIL NVARCHAR(1) DEFAULT 'F' NOT NULL,
      RECEIVE_CH_EMAIL NVARCHAR(1) DEFAULT 'F' NOT NULL,
      RECEIVE_DM_EMAIL NVARCHAR(1) DEFAULT 'F' NOT NULL,
      RECEIVE_NC_EMAIL NVARCHAR(1) DEFAULT 'F' NOT NULL,
      RECEIVE_TM_EMAIL NVARCHAR(1) DEFAULT 'F' NOT NULL,
      RECEIVE_SPR_EMAIL NVARCHAR(1) DEFAULT 'F' NOT NULL,
      RECEIVE_RI_EMAIL NVARCHAR(1) DEFAULT 'F' NOT NULL,
      RECEIVE_GT_EMAIL NVARCHAR(1) DEFAULT 'F' NOT NULL,
      PART_BUYER NVARCHAR(12),
      PART_PLANNER NVARCHAR(12),
      ERROR_CODE NUMERIC(1,0),
      ERROR_MSG NVARCHAR(MAX),
      HOST_ORGANIZATION NVARCHAR(10),
      HOST_LAST_MODIFIED_DATE DATETIME,
      HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE(),
      HOST_MRP_TYPE NVARCHAR(12) DEFAULT 'TIPQA' NOT NULL
    );

  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_PERSONNEL')
    ALTER TABLE STG_PERSONNEL ADD CONSTRAINT STG_PERSONNEL_PK PRIMARY KEY (STG_PERSONNEL_ID);

  IF COL_LENGTH('TM_PERSONNEL','HOST_MRP_TYPE') IS NULL
    ALTER TABLE TM_PERSONNEL ADD HOST_MRP_TYPE NVARCHAR(12);
  IF COL_LENGTH('TM_PERSONNEL','HOST_ORGANIZATION') IS NULL
    ALTER TABLE TM_PERSONNEL ADD HOST_ORGANIZATION NVARCHAR(10);
  IF COL_LENGTH('TM_PERSONNEL','HOST_LAST_IMPORT_DATE') IS NULL
    ALTER TABLE TM_PERSONNEL ADD HOST_LAST_IMPORT_DATE DATETIME DEFAULT GETDATE();

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;	
	
end
go

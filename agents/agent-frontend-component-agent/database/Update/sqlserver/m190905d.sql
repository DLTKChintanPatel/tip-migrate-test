/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/05/2019
   versions: WEB
      issue: 
       desc: Add Personnel Bum interface staging table
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190905d'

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
  if Not exists (select * from sysobjects where name = 'STG_PERSONNEL_BUM')
    CREATE TABLE STG_PERSONNEL_BUM (
      PERSONNEL_BUM_ID NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
      BUSINESS_UNIT NVARCHAR(3) NOT NULL,
      R_STATUS NVARCHAR(1) DEFAULT ('A') NOT NULL,
      TRANS_TYPE NVARCHAR(1) NOT NULL,
      TM_SUPERVISOR NVARCHAR(20),
      DEPT_NUM NVARCHAR(20),
      LOCATION_CODE NVARCHAR(20),
      WORK_SHIFT NVARCHAR(20),
      LOGINID NVARCHAR(8),
      AC_SUPERVISOR NVARCHAR(8),
      PERSONNEL_TITLE NVARCHAR(40),
      TM_ALLOW_BU_ACCESS NVARCHAR(1) DEFAULT 'F' NOT NULL,
      AC_ALLOW_BU_ACCESS NVARCHAR(1) DEFAULT 'F' NOT NULL,
      INSTRUCTOR NVARCHAR(1) DEFAULT 'F' NOT NULL,
      SHOW_PART_COST NVARCHAR(1) DEFAULT 'F' NOT NULL,
      PROJECT_ACCESS NVARCHAR(1) DEFAULT 'F' NOT NULL,
      PRINT_PART_COST NVARCHAR(1) DEFAULT 'F' NOT NULL,
      AC_TRACE NVARCHAR(1) DEFAULT 'F' NOT NULL,
      AM_TRACE NVARCHAR(1) DEFAULT 'F' NOT NULL,
      CA_TRACE NVARCHAR(1) DEFAULT 'F' NOT NULL,
      CH_TRACE NVARCHAR(1) DEFAULT 'F' NOT NULL,
      DM_TRACE NVARCHAR(1) DEFAULT 'F' NOT NULL,
      GT_TRACE NVARCHAR(1) DEFAULT 'F' NOT NULL,
      IP_TRACE NVARCHAR(1) DEFAULT 'F' NOT NULL,
      NC_TRACE NVARCHAR(1) DEFAULT 'F' NOT NULL,
      PS_TRACE NVARCHAR(1) DEFAULT 'F' NOT NULL,
      RI_TRACE NVARCHAR(1) DEFAULT 'F' NOT NULL,
      SN_TRACE NVARCHAR(1) DEFAULT 'F' NOT NULL,
      SPC_TRACE NVARCHAR(1) DEFAULT 'F' NOT NULL,
      SR_TRACE NVARCHAR(1) DEFAULT 'F' NOT NULL,
      TM_TRACE NVARCHAR(1) DEFAULT 'F' NOT NULL,
      SPR_TRACE NVARCHAR(1) DEFAULT 'F' NOT NULL,
      ERROR_CODE NUMERIC(1,0),
      ERROR_MSG NVARCHAR(MAX),
      SFE_TRACE NVARCHAR(1) DEFAULT 'F' NOT NULL,
      PERSONNEL_ID NVARCHAR(20)
    );

  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_PERSONNEL_BUM')
    ALTER TABLE STG_PERSONNEL_BUM ADD CONSTRAINT STG_PERSONNEL_BUM_PK PRIMARY KEY (PERSONNEL_BUM_ID);

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;	
	
end
go


/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Munish Oberoi
       date: 05/29/2019
   versions: 7.10.9
      issue: TipQAWeb background process.
       desc: Add tables for Agent Logs and staging.
 New Fields:

*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190529a'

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
  if Not exists (select * from sysobjects where name = 'G_AGENT_LOG_HEADER')
    create table G_AGENT_LOG_HEADER (
	  LOG_ID numeric(10,0) identity(1,1) not null,
	  SERVICE_TYPE nvarchar(20) not null,
	  PROCESS_TYPE nvarchar(20) not null,
	  AGENT_TYPE nvarchar(20) not null,
	  BUSINESS_UNIT nvarchar(3)
	);
	
  if Not exists (select * from sysobjects where name = 'G_AGENT_LOG_DETAIL')
    create table G_AGENT_LOG_DETAIL (
	  LOG_ID numeric(10,0) not null,
	  LOG_DATE datetime not null,
	  LOG_LEVEL numeric(1) not null,
	  LOG_TRACE nvarchar(255) not null
	);
	
  if Not exists (select * from sysobjects where name = 'STG_COMM_CODE')
    create table STG_COMM_CODE (
	  COMM_CODE_ID NUMERIC(10,0) identity(1,1) not null,
	  BUSINESS_UNIT NVARCHAR(3) not null,
	  COMM_REF_NUM NVARCHAR(81) not null,
	  COMM_DESC NVARCHAR(120),
	  R_STATUS NVARCHAR(1) default 'A' not null,
	  TRANS_TYPE NVARCHAR(1) not null,
	  HOST_LAST_MODIFIED_DATE DATETIME,
	  HOST_LAST_IMPORT_DATE DATE default getdate() not null,
	  HOST_MRP_TYPE NVARCHAR(20) default 'TIPQA' not null,
	  HOST_ORGANIZATION NVARCHAR(10),
	  ERROR_CODE NUMERIC(1,0),
	  ERROR_MSG NVARCHAR(MAX)
	);
	
end
go

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190529a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
if @res = 0
Begin
	PRINT 'execute ' + @filename
	-- ----------------------------------------------------------------------
	--			Put all SQL statements here
	-- ----------------------------------------------------------------------
  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'G_AGENT_LOG_HEADER')
    alter table G_AGENT_LOG_HEADER add constraint G_AGENT_LOG_HEADER_PK primary key (LOG_ID);

  if Not exists (select * from sysindexes where name = 'G_AGENT_LOG_DETAIL001')
    create index G_AGENT_LOG_DETAIL001 on G_AGENT_LOG_DETAIL (LOG_ID, LOG_DATE);

  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'STG_COMM_CODE')
    alter table STG_COMM_CODE add constraint STG_COMM_CODE_PK primary key (COMM_CODE_ID);

  IF COL_LENGTH('G_COMM_CODE','HOST_LAST_IMPORT_DATE') IS NULL
    alter table G_COMM_CODE add HOST_LAST_IMPORT_DATE datetime;
  IF COL_LENGTH('G_COMM_CODE','HOST_MRP_TYPE') IS NULL
    alter table G_COMM_CODE add HOST_MRP_TYPE nvarchar(20);
  IF COL_LENGTH('G_COMM_CODE','HOST_ORGANIZATION') IS NULL
    alter table G_COMM_CODE add HOST_ORGANIZATION nvarchar(10);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

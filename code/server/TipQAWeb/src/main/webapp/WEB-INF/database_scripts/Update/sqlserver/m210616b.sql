/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 06/16/2021
   versions: 10.0.0.16
      issue: TWJ-1016
       desc: New History Table SR_P_CODES_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210616b'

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

  set @ex = dbo.tableExists('SR_P_CODES_HIST');
  if @ex < 1
	begin
    CREATE TABLE dbo.SR_P_CODES_HIST
    (
      PROCESS_CODE nvarchar(20) NOT NULL,
      SUPPLIER_NUMBER nvarchar(30) NOT NULL,
      ADD_DATE datetime NULL,
      STATUS nvarchar(6) NULL,
      LOGIN_ID nvarchar(8) NULL,
      R_STATUS nvarchar(1) NOT NULL,
      BUSINESS_UNIT nvarchar(3) NOT NULL,
      SITE_CODE nvarchar(15) NOT NULL,
      PROCESS_MTSN numeric(10,0) NULL,
      ATTACHMENT_GRP numeric(10,0) NOT NULL,
      ORIG_BUSINESS_UNIT nvarchar(3) NOT NULL,
      SR_P_CODES_PK numeric(10,0) NOT NULL,
      SR_P_CODES_HIST_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
      SUPPLIER_REVISION numeric(10,0) NOT NULL,
      CONSTRAINT SR_P_CODES_HIST_PK PRIMARY KEY (SR_P_CODES_HIST_PK)
    );
    CREATE INDEX SR_P_CODES_HIST001 ON SR_P_CODES_HIST (SUPPLIER_NUMBER, SITE_CODE, BUSINESS_UNIT, SR_P_CODES_PK, SUPPLIER_REVISION);
  end;

  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
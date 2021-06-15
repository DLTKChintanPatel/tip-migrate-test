/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 06/16/2021
   versions: 10.0.0.16
      issue: TWJ-1016
       desc: New History Table SR_STAT_CHANGE_HIST
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210616h'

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
  --            Put all SQL statements here
  -- ----------------------------------------------------------------------

  set @ex = dbo.tableExists('SR_STAT_CHANGE_HIST');
  if @ex < 1
    begin
    CREATE TABLE dbo.SR_STAT_CHANGE_HIST
    (
      V_NUMBER nvarchar(30) NOT NULL,
      C_DATETIME datetime NOT NULL,
      LOGINID nvarchar(8) NULL,
      NEW_STATUS nvarchar(3) NULL,
      C_REASON nvarchar(48) NULL,
      BUSINESS_UNIT nvarchar(3) NOT NULL,
      SUPPLIER_STATUS nvarchar(20) NOT NULL,
      SITE_CODE nvarchar(15) NOT NULL,
      R_STATUS nvarchar(1) DEFAULT 'A' NOT NULL,
      SUPPLIER_REVISION numeric(10,0) NOT NULL,
      SR_STAT_CHANGE_PK numeric(10,0) NOT NULL,
      SR_STAT_CHANGE_HIST_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
      CONSTRAINT SR_STAT_CHANGE_HIST_PK PRIMARY KEY (SR_STAT_CHANGE_HIST_PK)
    );
  end;

  set @ex = dbo.indexExists('SR_STAT_CHANGE_HIST', 'SR_STAT_CHANGE_HIST001');
	if @ex < 1
	begin
    CREATE INDEX SR_STAT_CHANGE_HIST001 ON SR_STAT_CHANGE_HIST (V_NUMBER, SITE_CODE, BUSINESS_UNIT, SR_STAT_CHANGE_PK, SUPPLIER_REVISION);
	end;

  -- ----------------------------------------------------------------------
  -- This EXECUTE MUST be here to prevent this batch from running again
  -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
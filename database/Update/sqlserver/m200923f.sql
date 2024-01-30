/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/23/2020
   versions: 10.0.0.15
      issue: TWJ-783
       desc: New Table APQ_AGING
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200923f'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.15';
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

	set @ex = dbo.tableExists('APQ_AGING');
	if @ex < 1
	begin
		CREATE TABLE APQ_AGING (
      APQSN numeric(10,0) NULL,
      ACTION_DATE datetime NULL,
      BEFORE_STAT nvarchar(3) NULL,
      AFTER_STAT nvarchar(3) NULL,
      AFTER_RESP nvarchar(8) NULL,
      AFTER_DEPT nvarchar(20) NULL,
      ACTION_BY nvarchar(8) NULL,
      REVISION nvarchar(2) NULL,
      PREV_ACTION_DATE datetime NULL,
      DELAY_MIN numeric(10,0) NULL,
      AGING_MTSN numeric(10,0) NULL,
      ATTACHMENT_GRP numeric(10,0) NULL,
      BUSINESS_UNIT nvarchar(3) NOT NULL,
      APQ_AGING_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
      CONSTRAINT APQ_AGING_PK PRIMARY KEY (APQ_AGING_PK)
    );
    CREATE INDEX APQ_AGING001 ON APQ_AGING ( APQSN, BUSINESS_UNIT );
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
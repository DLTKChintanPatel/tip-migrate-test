/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/23/2020
   versions: 10.0.0.15
      issue: TWJ-1803
       desc: Add APQ_CRIT_ATTACH table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200923p'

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

	set @ex = dbo.tableExists('APQ_CRIT_ATTACH');
	if @ex < 1
	begin
		CREATE TABLE APQ_CRIT_ATTACH (
      AT_SN numeric(10,0) NOT NULL,
      AT_REV numeric(10,0) NOT NULL,
      FILENAME nvarchar(255) NULL,
      STORE_FILE nvarchar(1) NOT NULL,
      ATTACHMENT varbinary(MAX) NULL,
      BUSINESS_UNIT nvarchar(3) NOT NULL,
      STORE_DOC nvarchar(1) NOT NULL,
      DMSN numeric(10,0) NULL,
      PROPRIETARY nvarchar(1) NOT NULL,
      DMSN_BUSINESS_UNIT nvarchar(3) NULL,
      APQ_CRIT_ATTACH_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
      DOC_REV nvarchar(5) NULL,
      DOC_VIEWED nvarchar(1) NOT NULL,
      CONSTRAINT APQ_CRIT_ATTACH_PK PRIMARY KEY (APQ_CRIT_ATTACH_PK)
    );
    CREATE  UNIQUE INDEX APQ_CRIT_ATTACH001 ON APQ_CRIT_ATTACH (  AT_SN , AT_REV , BUSINESS_UNIT );
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
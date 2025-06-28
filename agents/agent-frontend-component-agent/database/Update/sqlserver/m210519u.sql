/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: selva
       date: 05/19/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: Add RSK_CRIT_ATTACH table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210519u'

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

	set @ex = dbo.tableExists('RSK_CRIT_ATTACH');
	if @ex < 1
	begin
		CREATE TABLE RSK_CRIT_ATTACH (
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
      RSK_CRIT_ATTACH_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
      DOC_REV nvarchar(5) NULL,
      DOC_VIEWED nvarchar(1) NOT NULL,
      PAGE numeric(10,0) NULL,
      CONSTRAINT RSK_CRIT_ATTACH_PK PRIMARY KEY (RSK_CRIT_ATTACH_PK)
    );
    CREATE  UNIQUE INDEX RSK_CRIT_ATTACH001 ON RSK_CRIT_ATTACH (  AT_SN , AT_REV , BUSINESS_UNIT );
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
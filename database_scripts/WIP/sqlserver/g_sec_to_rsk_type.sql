/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: selva
       date: 05/07/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: New Table G_SEC_TO_RSK_TYPE
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'rsk_g_sec_to_rsk_type'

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

	set @ex = dbo.tableExists('G_SEC_TO_RSK_TYPE');
	if @ex < 1
	begin
        CREATE TABLE G_SEC_TO_RSK_TYPE (
            SECURITY_GROUP nvarchar(10) NOT NULL,
            RSK_TYPE nvarchar(2) NOT NULL,
            BUSINESS_UNIT nvarchar(3) NOT NULL,
            DENY_CREATE nvarchar(1) NOT NULL,
            DENY_VIEW_EDIT nvarchar(1) NOT NULL,
            ALLOW_CREATE nvarchar(1) NOT NULL,
            ALLOW_EDIT nvarchar(1) NOT NULL,
            ALLOW_VIEW nvarchar(1) NOT NULL,
            ALLOW_CLOSE nvarchar(1) NOT NULL,
            G_SEC_TO_RSK_TYPE_PK numeric(10,0) NOT NULL IDENTITY(1,1),
            WHO_MODIFIED nvarchar(8),
            DATE_MODIFIED datetime,
            CONSTRAINT G_SEC_TO_RSK_TYPE_PK PRIMARY KEY (G_SEC_TO_RSK_TYPE_PK)
        );
        CREATE UNIQUE INDEX G_SEC_TO_RSK_TYPE001 ON G_SEC_TO_RSK_TYPE (SECURITY_GROUP, RSK_TYPE, BUSINESS_UNIT);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

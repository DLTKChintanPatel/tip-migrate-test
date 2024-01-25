/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 05/19/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: New Table RSK_APPR
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210519o'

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

	set @ex = dbo.tableExists('RSK_APPR');
	if @ex < 1
	begin

        CREATE TABLE RSK_APPR (
            RSK_APPR_PK numeric(10,0) NOT NULL IDENTITY(1,1),
            RSKSN numeric(10,0) NOT NULL,
            PRESP nvarchar(8) NOT NULL,
            REVISION nvarchar(2) NOT NULL,
            DATETIME_APPR datetime,
            APPROVEDBY nvarchar(8),
            APPROVAL_STATUS nvarchar(3),
            ASMNT_ORDER numeric(10,0),
            BUSINESS_UNIT nvarchar(3) NOT NULL,
            LINKED_APPR_GROUP nvarchar(8),
            CONSTRAINT RSK_APPR_PK PRIMARY KEY (RSK_APPR_PK)
          );

	end;

	set @ex = dbo.indexExists('RSK_APPR', 'RSK_APPR001');
    if @ex < 1
    begin
        CREATE INDEX RSK_APPR001 ON RSK_APPR (RSKSN, PRESP, REVISION, BUSINESS_UNIT);
    end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
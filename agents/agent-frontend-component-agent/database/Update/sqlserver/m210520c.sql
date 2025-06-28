/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 03/17/2021
   versions: 10.0.0.16
      issue: TWJ-841
       desc: New Table FME_APPR
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210520c'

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

	set @ex = dbo.tableExists('FME_APPR');
	if @ex < 1
	begin

        CREATE TABLE FME_APPR (
            FME_APPR_PK numeric(10,0) NOT NULL IDENTITY(1,1),
            FMESN numeric(10,0) NOT NULL,
            PRESP nvarchar(8) NOT NULL,
            REVISION nvarchar(2) NOT NULL,
            DATETIME_APPR datetime,
            APPROVEDBY nvarchar(8),
            APPROVAL_STATUS nvarchar(3),
            ASMNT_ORDER numeric(10,0),
            BUSINESS_UNIT nvarchar(3) NOT NULL,
            LINKED_APPR_GROUP nvarchar(8),
            CONSTRAINT FME_APPR_PK PRIMARY KEY (FME_APPR_PK)
          );
          
	end;
	
	set @ex = dbo.indexExists('FME_APPR', 'FME_APPR001');
    if @ex < 1
    begin
        CREATE INDEX FME_APPR001 ON FME_APPR (FMESN, PRESP, REVISION, BUSINESS_UNIT);
    end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
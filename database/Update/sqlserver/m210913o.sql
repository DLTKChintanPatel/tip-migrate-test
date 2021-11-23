/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/13/2021
   versions: 10.0.0.16
      issue: TWJ-5822
       desc: New Table CM_APPR
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210913o'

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

	set @ex = dbo.tableExists('CM_APPR');
	if @ex < 1
	begin

        CREATE TABLE CM_APPR (
            CM_APPR_PK numeric(10,0) NOT NULL IDENTITY(1,1),
            CMSN numeric(10,0) NOT NULL,
            PRESP nvarchar(8) NOT NULL,
            REVISION nvarchar(2) NOT NULL,
            DATETIME_APPR datetime,
            APPROVEDBY nvarchar(8),
            APPROVAL_STATUS nvarchar(3),
            ASMNT_ORDER numeric(10,0),
            BUSINESS_UNIT nvarchar(3) NOT NULL,
            LINKED_APPR_GROUP nvarchar(8),
            CONSTRAINT CM_APPR_PK PRIMARY KEY (CM_APPR_PK)
          );
	end;

    SET @ex = dbo.indexExists('CM_APPR', 'CM_APPR001');
    if @ex < 1
    BEGIN
        CREATE UNIQUE INDEX CM_APPR001 ON CM_APPR (CMSN,PRESP,REVISION,BUSINESS_UNIT);
    END;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
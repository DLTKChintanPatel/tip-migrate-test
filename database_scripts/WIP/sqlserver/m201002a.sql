/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 02/10/2020
   versions: WEB
      issue: TWJ-1842
       desc: New Table APQ_APPR
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201002a'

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

	set @ex = dbo.tableExists('APQ_APPR');
	if @ex < 1
	begin

        CREATE TABLE APQ_APPR (
            APQ_APPR_PK numeric(10,0) NOT NULL IDENTITY(1,1),
            APQSN numeric(10,0) NOT NULL,
            PRESP nvarchar(8) NOT NULL,
            REVISION nvarchar(2) NOT NULL,
            DATETIME_APPR datetime,
            APPROVEDBY nvarchar(8),
            APPROVAL_STATUS nvarchar(3),
            ASMNT_ORDER numeric(10,0),
            BUSINESS_UNIT nvarchar(3) NOT NULL,
            LINKED_APPR_GROUP nvarchar(8),
            CONSTRAINT APQ_APPR_PK PRIMARY KEY (APQ_APPR_PK)
          );
	end;
	
	set @ex = dbo.indexExists('APQ_APPR', 'APQ_APPR001');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX APQ_APPR001 ON APQ_APPR (APQSN,PRESP,REVISION,BUSINESS_UNIT);
	end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
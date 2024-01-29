/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/23/2020
   versions: WEB
      issue: TWJ-1803
       desc: New Table APQ_APPROVALS
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200923j'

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

	set @ex = dbo.tableExists('APQ_APPROVALS');
	if @ex < 1
	begin

        CREATE TABLE APQ_APPROVALS (
			APQ_APPROVALS_PK numeric(10,0) NOT NULL IDENTITY(1,1),
			APQ_TYPE nvarchar(2) NOT NULL,
			GROUP_ID nvarchar(8) NOT NULL,
			ASMNT_ORDER numeric(10,0),
			BUSINESS_UNIT nvarchar(3) NOT NULL,
			ORIG_BUSINESS_UNIT nvarchar(3) NOT NULL,
			LOCATE_CODE nvarchar(60),
			DATE_MODIFIED datetime,
			WHO_MODIFIED nvarchar(8),
			CONSTRAINT APQ_APPROVALS_PK PRIMARY KEY (APQ_APPROVALS_PK)
		);
	end;
	
	set @ex = dbo.indexExists('APQ_APPROVALS', 'APQ_APPROVALS001');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX APQ_APPROVALS001 ON APQ_APPROVALS (APQ_TYPE,GROUP_ID,LOCATE_CODE,BUSINESS_UNIT);
	end;

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
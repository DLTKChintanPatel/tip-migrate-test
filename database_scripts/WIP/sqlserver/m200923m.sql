/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/23/2020
   versions: WEB
      issue: TWJ-1803
       desc: Add APQ_TYPE_RPT_TYPE_REL Table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200923m'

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

	set @ex = dbo.tableExists('APQ_TYPE_RPT_TYPE_REL');
	if @ex < 1
	begin

        CREATE TABLE APQ_TYPE_RPT_TYPE_REL (
			APQ_TYPE_RPT_TYPE_REL_PK numeric(10,0) NOT NULL IDENTITY(1,1),
			APQ_TYPE nvarchar(2) NOT NULL,
			APQ_RPT_TYPE nvarchar(20) NOT NULL,
			BUSINESS_UNIT nvarchar(3) NOT NULL,
			CONSTRAINT APQ_TYPE_RPT_TYPE_REL_PK PRIMARY KEY (APQ_TYPE_RPT_TYPE_REL_PK)
		);
	end;
	
	set @ex = dbo.indexExists('APQ_TYPE_RPT_TYPE_REL', 'APQ_TYPE_RPT_TYPE_REL001');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX APQ_TYPE_RPT_TYPE_REL001 ON APQ_TYPE_RPT_TYPE_REL (APQ_TYPE,APQ_RPT_TYPE,BUSINESS_UNIT);
	end;

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/24/2021
   versions: 10.0.0.16
      issue: TWJ-5853
       desc: Add CM_TYPE_RPT_TYPE_REL Table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210924p'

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

	set @ex = dbo.tableExists('CM_TYPE_RPT_TYPE_REL');
	if @ex < 1
	begin

        CREATE TABLE CM_TYPE_RPT_TYPE_REL (
			CM_TYPE_RPT_TYPE_REL_PK numeric(10,0) NOT NULL IDENTITY(1,1),
			CM_TYPE nvarchar(2) NOT NULL,
			CM_RPT_TYPE nvarchar(20) NOT NULL,
			BUSINESS_UNIT nvarchar(3) NOT NULL,
			DATE_MODIFIED datetime,
			WHO_MODIFIED nvarchar(8),
			CONSTRAINT CM_TYPE_RPT_TYPE_REL_PK PRIMARY KEY (CM_TYPE_RPT_TYPE_REL_PK)
		);
	end;
	
	set @ex = dbo.indexExists('CM_TYPE_RPT_TYPE_REL', 'CM_TYPE_RPT_TYPE_REL001');
	if @ex < 1
	begin
		CREATE UNIQUE INDEX CM_TYPE_RPT_TYPE_REL001 ON CM_TYPE_RPT_TYPE_REL (CM_TYPE, CM_RPT_TYPE, BUSINESS_UNIT);
	end;

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
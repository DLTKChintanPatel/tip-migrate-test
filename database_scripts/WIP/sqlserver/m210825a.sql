/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date:08/25/2021
   versions: 10.0.0.16
      issue: TWJ-2332
       desc: New Table CM_CHANGE_DISPOSITION
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210825a'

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

	set @ex = dbo.tableExists('CM_CHANGE_DISPOSITION');
	if @ex < 1
	begin

        CREATE TABLE CM_CHANGE_DISPOSITION (
			CHANGE_DISPOSITION nvarchar(255) NOT NULL,
			CHANGE_DISPOSITION_DESC nvarchar(255),
			REVISED_BY nvarchar(8),
			DATE_REVISED datetime,
			R_STATUS nvarchar(1) NOT NULL,
			BUSINESS_UNIT nvarchar(3) NOT NULL,
			CM_CHANGE_DISPOSITION_PK numeric(10,0) NOT NULL IDENTITY(1,1),
			CONSTRAINT CM_CHANGE_DISPOSITION_PK PRIMARY KEY (CM_CHANGE_DISPOSITION_PK)
		);
		CREATE UNIQUE INDEX CM_CHANGE_DISPOSITION001 ON CM_CHANGE_DISPOSITION (CHANGE_DISPOSITION, BUSINESS_UNIT);
	end;

	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
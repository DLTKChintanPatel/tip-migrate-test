/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 03/11/2021
   versions: 10.0.0.16
      issue: TWJ-832
       desc: New table FME_FAILURE_MODE
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'fme_failure_mode'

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

	set @ex = dbo.tableExists('FME_FAILURE_MODE');
	if @ex < 1
	begin
	    CREATE TABLE FME_FAILURE_MODE (
	        FME_FAILURE_MODE_PK numeric(10, 0) IDENTITY(1, 1) NOT NULL,
	        FAILURE_MODE nvarchar(255) NOT NULL,
	        R_STATUS nvarchar(1) NOT NULL,
	        BuSINESS_UNIT nvarchar(3) NOT NULL,
	        REVISED_BY nvarchar(8) NULL,
	        DATE_REVISED datetime NULL,
	        CONSTRANT FME_FAILURE_MODE_PK PRIMARY KEY (FME_FAILURE_MODE_PK)
	    );
        CREATE UNIQUE INDEX FME_FAILURE_MODE1 ON FME_FAILURE_MODE (FAILURE_MODE, BUSINESS_UNIT);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

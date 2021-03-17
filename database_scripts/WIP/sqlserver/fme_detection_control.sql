/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 03/11/2021
   versions: 10.0.0.16
      issue: TWJ-832
       desc: New table FME_DETECTION_CONTROL
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'fme_detection_control'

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

	set @ex = dbo.tableExists('FME_DETECTION_CONTROL');
	if @ex < 1
	begin
	    CREATE TABLE FME_DETECTION_CONTROL (
	        FME_DETECTION_CONTROL_PK numeric(10, 0) IDENTITY(1, 1) NOT NULL,
	        DETECTION_CONTROL nvarchar(255) NOT NULL,
	        R_STATUS nvarchar(1) NOT NULL,
	        BuSINESS_UNIT nvarchar(3) NOT NULL,
	        REVISED_BY nvarchar(8) NULL,
	        DATE_REVISED datetime NULL,
	        CONSTRANT FME_DETECTION_CONTROL_PK PRIMARY KEY (FME_DETECTION_CONTROL_PK)
	    );
        CREATE UNIQUE INDEX FME_DETECTION_CONTROL1 ON FME_DETECTION_CONTROL (DETECTION_CONTROL, BUSINESS_UNIT);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

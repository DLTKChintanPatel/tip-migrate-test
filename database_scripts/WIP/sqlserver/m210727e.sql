/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Selva
       date: 07/27/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: New table RSK_POT_AREA_OF_IMPACT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210727e'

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

	set @ex = dbo.tableExists('RSK_POT_AREA_OF_IMPACT');
	if @ex < 1
	begin
	    CREATE TABLE RSK_POT_AREA_OF_IMPACT (
            RSK_POT_AREA_OF_IMPACT_PK numeric(10, 0) IDENTITY(1, 1) NOT NULL,
            POTENTIAL_AREAS_OF_IMPACT_NAME nvarchar(255) NOT NULL,
	        R_STATUS nvarchar(1) NOT NULL,
	        BUSINESS_UNIT nvarchar(3) NOT NULL,
	        REVISED_BY nvarchar(8) NULL,
	        DATE_REVISED datetime NULL,
	        CONSTRAINT RSK_POT_AREA_OF_IMPACT_PK PRIMARY KEY (RSK_POT_AREA_OF_IMPACT_PK)
	    );
        CREATE UNIQUE INDEX RSK_POT_AREA_OF_IMPACT001 ON RSK_POT_AREA_OF_IMPACT (POTENTIAL_AREAS_OF_IMPACT_NAME, BUSINESS_UNIT);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

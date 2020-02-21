/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: mwi
       date: 02/20/2020
   versions: 10.0.0.10
      issue: 39844
       desc: Add G_CONTRACT records to G_PROJECT if they don't already exist.
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm200221a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.10';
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

	INSERT INTO G_PROJECT (BUSINESS_UNIT, PROJECT, CONTRACT, PRIORITY_RATING, USE_PROJ_MRB_APPR, APPLIES_TO_FRACAS, PROJECT_DESC, CONTRACT_TYPE, R_STATUS, HOST_MRP_TYPE, HOST_LAST_IMPORT_DATE, HOST_ORGANIZATION, WHO_MODIFIED, DATE_MODIFIED, HOST_PROJECT_ID) SELECT BUSINESS_UNIT, PROJECT, CONTRACT, PRIORITY_RATING, USE_PROJ_MRB_APPR, APPLIES_TO_FRACAS, PROJECT_DESC, CONTRACT_TYPE, R_STATUS, HOST_MRP_TYPE, HOST_LAST_IMPORT_DATE, HOST_ORGANIZATION, REVISED_BY, DATE_REVISED, 0 FROM G_CONTRACT GC WHERE NOT EXISTS (SELECT 1 FROM G_PROJECT GP WHERE GP.PROJECT = GC.PROJECT AND GP.BUSINESS_UNIT = GC.BUSINESS_UNIT); 

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go


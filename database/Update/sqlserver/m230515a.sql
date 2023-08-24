/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: mwi
       date: 04/05/2023
   versions: 10.0.0.17
      issue: TWJ-8671
       desc: Create script for TCM_ALLOC_STAT_REASON_CODE table
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm230515a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.17';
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
	
    if Not exists (select * from sysobjects where name = 'TCM_ALLOC_STAT_REASON_CODE')
        CREATE TABLE TCM_ALLOC_STAT_REASON_CODE (
            TCM_ALLOC_STAT_REASON_CODE_PK NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
            REASON_CODE NVARCHAR(100) NOT NULL,
            ALLOCATION_STATUS NVARCHAR(20) NOT NULL,
            BUSINESS_UNIT NVARCHAR(3) NOT NULL,
            CONSTRAINT TCM_ALLOC_STAT_REASON_CODE_PK PRIMARY KEY (TCM_ALLOC_STAT_REASON_CODE_PK)
        );

    if Not exists (select * from sys.indexes where name='TCM_ALLOC_STAT_REASON_CODE001' AND object_id = OBJECT_ID('TCM_ALLOC_STAT_REASON_CODE'))
        CREATE UNIQUE INDEX TCM_ALLOC_STAT_REASON_CODE001 ON TCM_ALLOC_STAT_REASON_CODE (REASON_CODE, ALLOCATION_STATUS, BUSINESS_UNIT);

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 01/15/2021
   versions: 10.0.0.15
   issue: TWJ-3254
   desc: Increase Personnel ID to 50 character
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm210115b'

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

        
        ALTER TABLE AC_IDS ALTER COLUMN PERSONNEL_ID NVARCHAR(50);
       
        ALTER TABLE AC_IDS_AUDIT ALTER COLUMN PERSONNEL_ID NVARCHAR(50);
		
		ALTER TABLE CA_ENVIRONMENT_POPUP ALTER COLUMN PERSONNEL_ID NVARCHAR(50);
		
		ALTER TABLE CA_ENVIRONMENT_WITNESS ALTER COLUMN PERSONNEL_ID NVARCHAR(50);
		
		ALTER TABLE STG_PERSONNEL ALTER COLUMN PERSONNEL_ID NVARCHAR(50);
		 
		ALTER TABLE STG_PERSONNEL_BUM ALTER COLUMN PERSONNEL_ID NVARCHAR(50);
		
		ALTER TABLE TM_CLASS_SCHEDULE ALTER COLUMN PERSONNEL_ID NVARCHAR(50) NOT NULL;

        ALTER TABLE TM_CLASS_SCHEDULE_HIST ALTER COLUMN PERSONNEL_ID NVARCHAR(50) NOT NULL;

        ALTER TABLE TM_PERSONNEL ALTER COLUMN PERSONNEL_ID NVARCHAR(50);

        ALTER TABLE TM_PERSONNEL_AUDIT ALTER COLUMN PERSONNEL_ID NVARCHAR(50);
		
		ALTER TABLE G_HOST_TRANS ALTER COLUMN PERSONNEL_ID NVARCHAR(50);
		
		ALTER TABLE STG_PERSONNEL_BUM_JOB ALTER COLUMN PERSONNEL_ID NVARCHAR(50);
        

        -- ----------------------------------------------------------------------
        -- This EXECUTE MUST be here to prevent this batch from running again
        -- ----------------------------------------------------------------------
        execute update_end_step @p_update_filename = @filename;
    end
go
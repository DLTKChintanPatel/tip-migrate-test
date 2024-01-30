/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/16/2020
   versions: 10.0.0.11
      issue: TQ-2209
       desc: Add STG_PERSONNEL_BUM_JOB table
*/


DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm200316a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.11';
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

	set @ex = dbo.tableExists('STG_PERSONNEL_BUM_JOB');
	if @ex < 1
	begin
		CREATE TABLE STG_PERSONNEL_BUM_JOB (
			PERSONNEL_BUM_JOB_ID NUMERIC(10,0) IDENTITY(1,1) NOT NULL,
			PERSONNEL_ID NVARCHAR(20) NOT NULL,
			BUSINESS_UNIT NVARCHAR(3) NOT NULL,
			JOB_CODE NVARCHAR(20) NOT NULL,
			R_STATUS NVARCHAR(1) DEFAULT 'A' NOT NULL,
			TRANS_TYPE NVARCHAR(1) DEFAULT 'A' NOT NULL,
			ERROR_CODE NUMERIC(1,0),
			ERROR_MSG nvarchar(MAX),
			CONSTRAINT STG_PERSONNEL_BUM_JOB_PK PRIMARY KEY (PERSONNEL_BUM_JOB_ID)
		);
	end;

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go


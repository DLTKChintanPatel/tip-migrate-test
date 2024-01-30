/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Travis Bemann
       date: 3/13/2020
   versions: 10.0.0.07
      issue: 39006
       desc: Missing fields to add to TM_PERSONNEL_AUDIT table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ti int
select @filename = 'm200313b'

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
	set @ti = dbo.columnExists('TM_PERSONNEL_AUDIT', 'HOST_MRP_TYPE');
	if @ti < 1
	Begin
	  ALTER TABLE TM_PERSONNEL_AUDIT ADD HOST_MRP_TYPE NVARCHAR(12) NULL;
	End

	set @ti = dbo.columnExists('TM_PERSONNEL_AUDIT', 'HOST_ORGANIZATION');
	if @ti < 1
	Begin
	  ALTER TABLE TM_PERSONNEL_AUDIT ADD HOST_ORGANIZATION NVARCHAR(10) NULL;
	End
	
	set @ti = dbo.columnExists('TM_PERSONNEL_AUDIT', 'HOST_LAST_IMPORT_DATE');
	if @ti < 1
	Begin
	  ALTER TABLE TM_PERSONNEL_AUDIT ADD HOST_LAST_IMPORT_DATE DATETIME NULL;
	End

    -- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------	
	execute update_end_step @p_update_filename = @filename;	
	
end
go

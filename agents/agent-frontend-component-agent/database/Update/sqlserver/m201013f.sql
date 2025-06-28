/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 10/13/2020
   versions: 10.0.0.15
      issue: TWJ-1873
       desc: Add PURGE_DB_RECORDS_OLDER_THAN column and change current value of PRINT_CSV_LBL_FILE in G_BUSINESS_UNIT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm201013f'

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
	
	UPDATE G_BUSINESS_UNIT SET PRINT_CSV_LBL_FILE = 'C' WHERE PRINT_CSV_LBL_FILE = 'T';
	UPDATE G_BUSINESS_UNIT SET PRINT_CSV_LBL_FILE = 'P' WHERE PRINT_CSV_LBL_FILE = 'F';
	
	set @ex = dbo.columnExists('G_BUSINESS_UNIT', 'PURGE_DB_RECORDS_OLDER_THAN');
		if @ex < 1
		begin
			ALTER TABLE G_BUSINESS_UNIT 
			ADD PURGE_DB_RECORDS_OLDER_THAN NUMERIC(10,0) NULL DEFAULT 0 WITH VALUES;
		end;
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
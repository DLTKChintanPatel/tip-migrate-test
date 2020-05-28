/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/21/2019
   versions: 
      issue: 36709
       desc: Request maximum description text limit be increased to 80 characters for all fields listed in the ticket
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190521a'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.9';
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
    IF COL_LENGTH('G_CAUSE_CODES','CAUSE_LONG_DESC') IS NOT NULL
      ALTER TABLE G_CAUSE_CODES ALTER COLUMN CAUSE_LONG_DESC NVARCHAR(80);

    IF COL_LENGTH('G_CA_CODE','CORRECT_LONG_DESC') IS NOT NULL
      ALTER TABLE G_CA_CODE ALTER COLUMN CORRECT_LONG_DESC NVARCHAR(80);
    
    IF COL_LENGTH('G_PROCESS_CODES','PROCESS_DESC') IS NOT NULL
      ALTER TABLE G_PROCESS_CODES ALTER COLUMN PROCESS_DESC NVARCHAR(80);

    IF COL_LENGTH('G_DISP_CODES','DIS_LONG_DESC') IS NOT NULL
      ALTER TABLE G_DISP_CODES ALTER COLUMN DIS_LONG_DESC NVARCHAR(80);

    IF COL_LENGTH('G_DEFECT_CODES','DEF_LONG_DESC') IS NOT NULL
      ALTER TABLE G_DEFECT_CODES ALTER COLUMN DEF_LONG_DESC NVARCHAR(80);
	
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go

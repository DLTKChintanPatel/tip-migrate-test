/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 04/11/2022
   versions: 10.0.0.17
      issue: TWJ-7098
       desc: Add new fields and set default for PART_GROUP_VALIDATE in RI_SETUP table
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @ex int
select @filename = 'm220411a'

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
    --            Put all SQL statements here
    -- ----------------------------------------------------------------------
    
    set @ex = dbo.columnExists('RI_SETUP', 'LOCK_PART_GROUP_FLD');
    if @ex < 1
    begin
        ALTER TABLE RI_SETUP ADD LOCK_PART_GROUP_FLD nvarchar(1) DEFAULT 'F' WITH VALUES;
    end;

    set @ex = dbo.columnExists('RI_SETUP', 'PART_GROUP_VALIDATE');
	  if @ex > 0
	  IF EXISTS(SELECT * FROM information_schema.columns WHERE table_name = 'RI_SETUP'
		AND column_name = 'PART_GROUP_VALIDATE' AND column_default is NULL)
		ALTER TABLE RI_SETUP ADD DEFAULT 'O' FOR PART_GROUP_VALIDATE;


    set @ex = dbo.columnExists('RI_SETUP', 'APPLIES_TO_SI_PART_GROUP');
    if @ex < 1
    begin
        ALTER TABLE RI_SETUP ADD APPLIES_TO_SI_PART_GROUP nvarchar(1) DEFAULT 'F' WITH VALUES;
    end;
    

    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
 
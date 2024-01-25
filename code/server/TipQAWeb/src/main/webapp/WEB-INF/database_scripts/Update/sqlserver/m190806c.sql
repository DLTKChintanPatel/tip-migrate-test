/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/06/2019
   versions: WEB
      issue: 
       desc: ADD HOST_* fields to G_DEPARTMENTS table
 New Fields: 
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190806c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '7.10.10';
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
		
  IF COL_LENGTH('G_DEPARTMENTS','HOST_LAST_IMPORT_DATE') IS NULL
    ALTER TABLE G_DEPARTMENTS ADD HOST_LAST_IMPORT_DATE datetime DEFAULT getdate();
	
  IF COL_LENGTH('G_DEPARTMENTS','HOST_MRP_TYPE') IS NULL
    ALTER TABLE G_DEPARTMENTS ADD HOST_MRP_TYPE nvarchar(20) DEFAULT 'TIPQA' NOT NULL;
	
  IF COL_LENGTH('G_DEPARTMENTS','HOST_ORGANIZATION') IS NULL
    ALTER TABLE G_DEPARTMENTS ADD HOST_ORGANIZATION nvarchar(10);
	

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
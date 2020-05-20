/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/22/2019
   versions: WEB
      issue: 
       desc: Add new column for G_OPERATION_EXT as constraint
 New Fields: OPERATION_EXT_ID
*/

DECLARE @filename varchar(10)
DECLARE @res int
select @filename = 'm190923d'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.0.0.06';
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
  IF COL_LENGTH('G_OPERATION_EXT','OPERATION_EXT_ID') IS NULL
    ALTER TABLE G_OPERATION_EXT ADD OPERATION_EXT_ID NUMERIC(10,0) IDENTITY(1,1) NOT NULL;

  if Not exists (select * from information_schema.table_constraints where constraint_type = 'PRIMARY KEY' and table_name = 'G_OPERATION_EXT')
    ALTER TABLE G_OPERATION_EXT ADD constraint G_OPERATION_EXT_PK Primary Key(OPERATION_EXT_ID);

	execute update_end_step @p_update_filename = @filename;
end
go


/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: TIP
       date: 12/32/2023
   versions: 10.18
      issue: 
       desc: Add Foreign key for AC_SECURITY_GROUP_EXT
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
DECLARE @ConstraintName nvarchar(200)
select @filename = 'm231232c'

execute @res = update_begin_step @p_update_filename = @filename, @p_version = '10.18';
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


		
	-- NC_PWADMIN_EXT
	IF NOT EXISTS (SELECT * FROM information_schema.table_constraints WHERE constraint_type = 'FOREIGN KEY' AND table_name = 'NC_PWADMIN_EXT')
		ALTER TABLE NC_PWADMIN_EXT ADD CONSTRAINT FK_NC_PWADMIN_EXT FOREIGN KEY (NC_PWADMIN_PK) REFERENCES NC_PWADMIN(NC_PWADMIN_PK);
		
	-- NC_TYPE_EXT
	IF NOT EXISTS (SELECT * FROM information_schema.table_constraints WHERE constraint_type = 'FOREIGN KEY' AND table_name = 'NC_TYPE_EXT')
		ALTER TABLE NC_TYPE_EXT ADD CONSTRAINT FK_NC_TYPE_EXT FOREIGN KEY (NC_TYPE_PK) REFERENCES NC_TYPE(NC_TYPE_PK);
		
	-- NC_TYPE_EXT_HIST
	IF NOT EXISTS (SELECT * FROM information_schema.table_constraints WHERE constraint_type = 'FOREIGN KEY' AND table_name = 'NC_TYPE_EXT_HIST')
		ALTER TABLE NC_TYPE_EXT_HIST ADD CONSTRAINT FK_NC_TYPE_EXT_HIST FOREIGN KEY (NC_TYPE_HIST_PK) REFERENCES NC_TYPE_HIST(NC_TYPE_HIST_PK);
		
	
	
	


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
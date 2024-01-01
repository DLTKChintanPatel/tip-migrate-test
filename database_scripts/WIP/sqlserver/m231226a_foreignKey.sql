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

	-- SN_BOM_LOWER_EXT
	IF NOT EXISTS (SELECT * FROM information_schema.table_constraints WHERE constraint_type = 'FOREIGN KEY' AND table_name = 'SN_BOM_LOWER_EXT')
		ALTER TABLE SN_BOM_LOWER_EXT ADD CONSTRAINT FK_SN_BOM_LOWER_EXT FOREIGN KEY (SN_BOM_LOWER_PK) REFERENCES SN_BOM_LOWER(SN_BOM_LOWER_PK);
		
	-- SN_LOWER_LEVEL_EXT
	IF NOT EXISTS (SELECT * FROM information_schema.table_constraints WHERE constraint_type = 'FOREIGN KEY' AND table_name = 'SN_LOWER_LEVEL_EXT')
		ALTER TABLE SN_LOWER_LEVEL_EXT ADD CONSTRAINT FK_SN_LOWER_LEVEL_EXT FOREIGN KEY (SN_LOWER_LEVEL_PK) REFERENCES SN_LOWER_LEVEL(SN_LOWER_LEVEL_PK);
		
	-- SN_SETUP_EXT
	IF NOT EXISTS (SELECT * FROM information_schema.table_constraints WHERE constraint_type = 'FOREIGN KEY' AND table_name = 'SN_SETUP_EXT')
		ALTER TABLE SN_SETUP_EXT ADD CONSTRAINT FK_SN_SETUP_EXT FOREIGN KEY (SN_SETUP_PK) REFERENCES SN_SETUP(SN_SETUP_PK);
		
	-- SR_COMM_STATUS_AUDIT_EXT
	IF NOT EXISTS (SELECT * FROM information_schema.table_constraints WHERE constraint_type = 'FOREIGN KEY' AND table_name = 'SR_COMM_STATUS_AUDIT_EXT')
		ALTER TABLE SR_COMM_STATUS_AUDIT_EXT ADD CONSTRAINT FK_SR_COMM_STATUS_AUDIT_EXT FOREIGN KEY (SR_COMMODITY_STATUS_AUDIT_PK) REFERENCES SR_COMMODITY_STATUS_AUDIT(SR_COMMODITY_STATUS_AUDIT_PK);
		
		
	
	
	


	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
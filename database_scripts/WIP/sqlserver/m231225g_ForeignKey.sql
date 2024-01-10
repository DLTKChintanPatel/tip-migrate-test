/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: TIP
       date: 12/32/2023
   versions: 10.18
      issue: 
       desc: Add Foreign key for AC_SECURITY_GROUP_EXT
*/

DECLARE @filename varchar(15)
DECLARE @res int
DECLARE @cnt int
DECLARE @ConstraintName nvarchar(200)
select @filename = 'm-mis-fk-1'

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

	-- AC_SECURITY_GROUP_EXT
	IF NOT EXISTS (SELECT * FROM information_schema.table_constraints WHERE constraint_type = 'FOREIGN KEY' AND table_name = 'AC_SECURITY_GROUP_EXT')
		ALTER TABLE AC_SECURITY_GROUP_EXT ADD CONSTRAINT FK_AC_SECURITY_GROUP_EXT FOREIGN KEY (AC_SECURITY_GROUP_PK) REFERENCES AC_SECURITY_GROUP(AC_SECURITY_GROUP_PK);
		
	
		
	-- CA_TYPE_EXT
	IF NOT EXISTS (SELECT * FROM information_schema.table_constraints WHERE constraint_type = 'FOREIGN KEY' AND table_name = 'CA_TYPE_EXT')
		ALTER TABLE CA_TYPE_EXT ADD CONSTRAINT FK_CA_TYPE_EXT FOREIGN KEY (CA_TYPE_PK) REFERENCES CA_TYPE(CA_TYPE_PK);
		
	-- CA_TYPE_EXT_HIST
	IF NOT EXISTS (SELECT * FROM information_schema.table_constraints WHERE constraint_type = 'FOREIGN KEY' AND table_name = 'CA_TYPE_EXT_HIST')
		ALTER TABLE CA_TYPE_EXT_HIST ADD CONSTRAINT FK_CA_TYPE_EXT_HIST FOREIGN KEY (CA_TYPE_HIST_PK) REFERENCES CA_TYPE_HIST(CA_TYPE_HIST_PK);
		
	-- CH_TYPE_EXT
	IF NOT EXISTS (SELECT * FROM information_schema.table_constraints WHERE constraint_type = 'FOREIGN KEY' AND table_name = 'CH_TYPE_EXT')
		ALTER TABLE CH_TYPE_EXT ADD CONSTRAINT FK_CH_TYPE_EXT FOREIGN KEY (CH_TYPE_PK) REFERENCES CH_TYPE(CH_TYPE_PK);
		
	-- DM_TYPE_EXT
	IF NOT EXISTS (SELECT * FROM information_schema.table_constraints WHERE constraint_type = 'FOREIGN KEY' AND table_name = 'DM_TYPE_EXT')
		ALTER TABLE DM_TYPE_EXT ADD CONSTRAINT FK_DM_TYPE_EXT FOREIGN KEY (DM_TYPE_PK) REFERENCES DM_TYPE(DM_TYPE_PK);
		
	-- DM_TYPE_EXT_HIST
	IF NOT EXISTS (SELECT * FROM information_schema.table_constraints WHERE constraint_type = 'FOREIGN KEY' AND table_name = 'DM_TYPE_EXT_HIST')
		ALTER TABLE DM_TYPE_EXT_HIST ADD CONSTRAINT FK_DM_TYPE_EXT_HIST FOREIGN KEY (DM_TYPE_HIST_PK) REFERENCES DM_TYPE_HIST(DM_TYPE_HIST_PK);
			
	-- GT_TYPE_EXT_HIST
	IF NOT EXISTS (SELECT * FROM information_schema.table_constraints WHERE constraint_type = 'FOREIGN KEY' AND table_name = 'GT_TYPE_EXT_HIST')
		ALTER TABLE GT_TYPE_EXT_HIST ADD CONSTRAINT FK_GT_TYPE_EXT_HIST FOREIGN KEY (GT_TYPE_HIST_PK) REFERENCES GT_TYPE_HIST(GT_TYPE_HIST_PK);
		
	-- IP_TYPE_EXT
	IF NOT EXISTS (SELECT * FROM information_schema.table_constraints WHERE constraint_type = 'FOREIGN KEY' AND table_name = 'IP_TYPE_EXT')
		ALTER TABLE IP_TYPE_EXT ADD CONSTRAINT FK_IP_TYPE_EXT FOREIGN KEY (IP_TYPE_PK) REFERENCES IP_TYPE(IP_TYPE_PK);
		
	-- NC_PWADMIN_EXT
	IF NOT EXISTS (SELECT * FROM information_schema.table_constraints WHERE constraint_type = 'FOREIGN KEY' AND table_name = 'NC_PWADMIN_EXT')
		ALTER TABLE NC_PWADMIN_EXT ADD CONSTRAINT FK_NC_PWADMIN_EXT FOREIGN KEY (NC_PWADMIN_PK) REFERENCES NC_PWADMIN(NC_PWADMIN_PK);
		
	-- NC_TYPE_EXT
	IF NOT EXISTS (SELECT * FROM information_schema.table_constraints WHERE constraint_type = 'FOREIGN KEY' AND table_name = 'NC_TYPE_EXT')
		ALTER TABLE NC_TYPE_EXT ADD CONSTRAINT FK_NC_TYPE_EXT FOREIGN KEY (NC_TYPE_PK) REFERENCES NC_TYPE(NC_TYPE_PK);
		
	-- NC_TYPE_EXT_HIST
	IF NOT EXISTS (SELECT * FROM information_schema.table_constraints WHERE constraint_type = 'FOREIGN KEY' AND table_name = 'NC_TYPE_EXT_HIST')
		ALTER TABLE NC_TYPE_EXT_HIST ADD CONSTRAINT FK_NC_TYPE_EXT_HIST FOREIGN KEY (NC_TYPE_HIST_PK) REFERENCES NC_TYPE_HIST(NC_TYPE_HIST_PK);
		
	
	-- SN_BOM_LOWER_EXT TODO:
	-- IF NOT EXISTS (SELECT * FROM information_schema.table_constraints WHERE constraint_type = 'FOREIGN KEY' AND table_name = 'SN_BOM_LOWER_EXT')
	-- 	ALTER TABLE SN_BOM_LOWER_EXT ADD CONSTRAINT FK_SN_BOM_LOWER_EXT FOREIGN KEY (SN_BOM_LOWER_PK) REFERENCES SN_BOM_LOWER(SN_BOM_LOWER_PK);
		
	-- SN_LOWER_LEVEL_EXT
	IF NOT EXISTS (SELECT * FROM information_schema.table_constraints WHERE constraint_type = 'FOREIGN KEY' AND table_name = 'SN_LOWER_LEVEL_EXT')
		ALTER TABLE SN_LOWER_LEVEL_EXT ADD CONSTRAINT FK_SN_LOWER_LEVEL_EXT FOREIGN KEY (SN_LOWER_LEVEL_PK) REFERENCES SN_LOWER_LEVEL(SN_LOWER_LEVEL_PK);
		
	-- -- SN_SETUP_EXT TODO:
	-- IF NOT EXISTS (SELECT * FROM information_schema.table_constraints WHERE constraint_type = 'FOREIGN KEY' AND table_name = 'SN_SETUP_EXT')
	-- 	ALTER TABLE SN_SETUP_EXT ADD CONSTRAINT FK_SN_SETUP_EXT FOREIGN KEY (SN_SETUP_PK) REFERENCES SN_SETUP(SN_SETUP_PK);
		
	-- SR_COMM_STATUS_AUDIT_EXT
	IF NOT EXISTS (SELECT * FROM information_schema.table_constraints WHERE constraint_type = 'FOREIGN KEY' AND table_name = 'SR_COMM_STATUS_AUDIT_EXT')
		ALTER TABLE SR_COMM_STATUS_AUDIT_EXT ADD CONSTRAINT FK_SR_COMM_STATUS_AUDIT_EXT FOREIGN KEY (SR_COMMODITY_STATUS_AUDIT_PK) REFERENCES SR_COMMODITY_STATUS_AUDIT(SR_COMMODITY_STATUS_AUDIT_PK);
		
	
	-- G_BUSINESS_UNIT_EXT
	IF NOT EXISTS (SELECT * FROM information_schema.table_constraints WHERE constraint_type = 'FOREIGN KEY' AND table_name = 'G_BUSINESS_UNIT_EXT')
		ALTER TABLE G_BUSINESS_UNIT_EXT ADD CONSTRAINT FK_G_BUSINESS_UNIT_EXT FOREIGN KEY (G_BUSINESS_UNIT_PK) REFERENCES G_BUSINESS_UNIT(G_BUSINESS_UNIT_PK);
	

	-- SR_PART_NUM_STATUS_AUDIT_EXT
	IF NOT EXISTS (SELECT * FROM information_schema.table_constraints WHERE constraint_type = 'FOREIGN KEY' AND table_name = 'SR_PART_NUM_STATUS_AUDIT_EXT')
		ALTER TABLE SR_PART_NUM_STATUS_AUDIT_EXT ADD CONSTRAINT FK_SR_PART_NUM_STATUS_AUDIT_EXT FOREIGN KEY (SR_PART_NUM_STATUS_AUDIT_PK) REFERENCES SR_PART_NUMBER_STATUS_AUDIT(SR_PART_NUM_STATUS_AUDIT_PK);

    
	-- SR_PN_CERT_AUDIT_EXT
	IF NOT EXISTS (SELECT * FROM information_schema.table_constraints WHERE constraint_type = 'FOREIGN KEY' AND table_name = 'SR_PN_CERT_AUDIT_EXT')
		ALTER TABLE SR_PN_CERT_AUDIT_EXT ADD CONSTRAINT FK_SR_PN_CERT_AUDIT_EXT FOREIGN KEY (SR_PN_CERT_AUDIT_PK) REFERENCES SR_PN_CERT_AUDIT(SR_PN_CERT_AUDIT_PK);
	
	

	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
go
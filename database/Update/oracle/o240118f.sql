/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 01/18/2024
   versions: 10.18
   issue: 2059249
   desc:  script to add Foreign key
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  table_does_not_exist EXCEPTION;
  primary_key_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_does_not_exist, -942);
  PRAGMA EXCEPTION_INIT(primary_key_exist, -2260);
  v_fk_exists number := 0;  
BEGIN
  filename := 'o240118f';
  res := update_begin_step(filename, '10.18');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
	
		
	   -- AC_SECURITY_GROUP_EXT
	   DELETE FROM AC_SECURITY_GROUP_EXT ext WHERE ext.AC_SECURITY_GROUP_PK NOT IN ( SELECT tbl.AC_SECURITY_GROUP_PK FROM AC_SECURITY_GROUP tbl );
	   BEGIN
	       SELECT count(*) into v_fk_exists FROM all_constraints 
			  WHERE upper(table_name) = 'AC_SECURITY_GROUP_EXT' 
			  AND CONSTRAINT_TYPE = 'R'
			  AND OWNER = (
			  	select sys_context( 'userenv', 'current_schema' ) from dual
			  );
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE AC_SECURITY_GROUP_EXT ADD CONSTRAINT FK_AC_SECURITY_GROUP_EXT FOREIGN KEY (AC_SECURITY_GROUP_PK) REFERENCES AC_SECURITY_GROUP(AC_SECURITY_GROUP_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
				NULL;
	   END;
	   
	   -- AM_TYPE_EXT
	   DELETE FROM AM_TYPE_EXT ext WHERE ext.AM_TYPE_PK NOT IN ( SELECT tbl.AM_TYPE_PK FROM AM_TYPE tbl );
	   BEGIN
	       SELECT count(*) into v_fk_exists FROM all_constraints 
			  WHERE upper(table_name) = 'AM_TYPE_EXT' 
			  AND CONSTRAINT_TYPE = 'R'
			  AND OWNER = (
			  	select sys_context( 'userenv', 'current_schema' ) from dual
			  );
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE AM_TYPE_EXT ADD CONSTRAINT FK_AM_TYPE_EXT FOREIGN KEY (AM_TYPE_PK) REFERENCES AM_TYPE(AM_TYPE_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
				NULL;
	   END;
	   
	   -- CA_TYPE_EXT
	   DELETE FROM CA_TYPE_EXT ext WHERE ext.CA_TYPE_PK NOT IN ( SELECT tbl.CA_TYPE_PK FROM CA_TYPE tbl );
	   BEGIN
	       SELECT count(*) into v_fk_exists FROM all_constraints 
			  WHERE upper(table_name) = 'CA_TYPE_EXT' 
			  AND CONSTRAINT_TYPE = 'R'
			  AND OWNER = (
			  	select sys_context( 'userenv', 'current_schema' ) from dual
			  );
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE CA_TYPE_EXT ADD CONSTRAINT FK_CA_TYPE_EXT FOREIGN KEY (CA_TYPE_PK) REFERENCES CA_TYPE(CA_TYPE_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
				NULL;
	   END;
	   
	   -- CA_TYPE_EXT_HIST
	   DELETE FROM CA_TYPE_EXT_HIST ext WHERE ext.CA_TYPE_HIST_PK NOT IN ( SELECT tbl.CA_TYPE_HIST_PK FROM CA_TYPE_HIST tbl );
	   BEGIN
	       SELECT count(*) into v_fk_exists FROM all_constraints 
			  WHERE upper(table_name) = 'CA_TYPE_EXT_HIST' 
			  AND CONSTRAINT_TYPE = 'R'
			  AND OWNER = (
			  	select sys_context( 'userenv', 'current_schema' ) from dual
			  );
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE CA_TYPE_EXT_HIST ADD CONSTRAINT FK_CA_TYPE_EXT_HIST FOREIGN KEY (CA_TYPE_HIST_PK) REFERENCES CA_TYPE_HIST(CA_TYPE_HIST_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
				NULL;
	   END;
	   
	   -- CH_TYPE_EXT
	   DELETE FROM CH_TYPE_EXT ext WHERE ext.CH_TYPE_PK NOT IN ( SELECT tbl.CH_TYPE_PK FROM CH_TYPE tbl );
	   BEGIN
	       SELECT count(*) into v_fk_exists FROM all_constraints 
			  WHERE upper(table_name) = 'CH_TYPE_EXT' 
			  AND CONSTRAINT_TYPE = 'R'
			  AND OWNER = (
			  	select sys_context( 'userenv', 'current_schema' ) from dual
			  );
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE CH_TYPE_EXT ADD CONSTRAINT FK_CH_TYPE_EXT FOREIGN KEY (CH_TYPE_PK) REFERENCES CH_TYPE(CH_TYPE_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
				NULL;
	   END;
	     
	   -- DM_TYPE_EXT
	   DELETE FROM DM_TYPE_EXT ext WHERE ext.DM_TYPE_PK NOT IN ( SELECT tbl.DM_TYPE_PK FROM DM_TYPE tbl );
	   BEGIN
	       SELECT count(*) into v_fk_exists FROM all_constraints 
			  WHERE upper(table_name) = 'DM_TYPE_EXT' 
			  AND CONSTRAINT_TYPE = 'R'
			  AND OWNER = (
			  	select sys_context( 'userenv', 'current_schema' ) from dual
			  );
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE DM_TYPE_EXT ADD CONSTRAINT FK_DM_TYPE_EXT FOREIGN KEY (DM_TYPE_PK) REFERENCES DM_TYPE(DM_TYPE_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
				NULL;
	   END;
	   
	   -- DM_TYPE_EXT_HIST
	   DELETE FROM DM_TYPE_EXT_HIST ext WHERE ext.DM_TYPE_HIST_PK NOT IN ( SELECT tbl.DM_TYPE_HIST_PK FROM DM_TYPE_HIST tbl );
	   BEGIN
	       SELECT count(*) into v_fk_exists FROM all_constraints 
			  WHERE upper(table_name) = 'DM_TYPE_EXT_HIST' 
			  AND CONSTRAINT_TYPE = 'R'
			  AND OWNER = (
			  	select sys_context( 'userenv', 'current_schema' ) from dual
			  );
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE DM_TYPE_EXT_HIST ADD CONSTRAINT FK_DM_TYPE_EXT_HIST FOREIGN KEY (DM_TYPE_HIST_PK) REFERENCES DM_TYPE_HIST(DM_TYPE_HIST_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
				NULL;
	   END;
	   
	   
	   -- GT_TYPE_EXT
	   DELETE FROM GT_TYPE_EXT ext WHERE ext.GT_TYPE_PK NOT IN ( SELECT tbl.GT_TYPE_PK FROM GT_TYPE tbl );
	   BEGIN
	       SELECT count(*) into v_fk_exists FROM all_constraints 
			  WHERE upper(table_name) = 'GT_TYPE_EXT' 
			  AND CONSTRAINT_TYPE = 'R'
			  AND OWNER = (
			  	select sys_context( 'userenv', 'current_schema' ) from dual
			  );
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE GT_TYPE_EXT ADD CONSTRAINT FK_GT_TYPE_EXT FOREIGN KEY (GT_TYPE_PK) REFERENCES GT_TYPE(GT_TYPE_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
				NULL;
	   END;
	   
	   -- GT_TYPE_EXT_HIST
	   DELETE FROM GT_TYPE_EXT_HIST ext WHERE ext.GT_TYPE_HIST_PK NOT IN ( SELECT tbl.GT_TYPE_HIST_PK FROM GT_TYPE_HIST tbl );
	   BEGIN
	       SELECT count(*) into v_fk_exists FROM all_constraints 
			  WHERE upper(table_name) = 'GT_TYPE_EXT_HIST' 
			  AND CONSTRAINT_TYPE = 'R'
			  AND OWNER = (
			  	select sys_context( 'userenv', 'current_schema' ) from dual
			  );
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE GT_TYPE_EXT_HIST ADD CONSTRAINT FK_GT_TYPE_EXT_HIST FOREIGN KEY (GT_TYPE_HIST_PK) REFERENCES GT_TYPE_HIST(GT_TYPE_HIST_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
				NULL;
	   END;
	   
	   -- IP_TYPE_EXT
	   DELETE FROM IP_TYPE_EXT ext WHERE ext.IP_TYPE_PK NOT IN ( SELECT tbl.IP_TYPE_PK FROM IP_TYPE tbl );
	   BEGIN
	       SELECT count(*) into v_fk_exists FROM all_constraints 
			  WHERE upper(table_name) = 'IP_TYPE_EXT' 
			  AND CONSTRAINT_TYPE = 'R'
			  AND OWNER = (
			  	select sys_context( 'userenv', 'current_schema' ) from dual
			  );
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE IP_TYPE_EXT ADD CONSTRAINT FK_IP_TYPE_EXT FOREIGN KEY (IP_TYPE_PK) REFERENCES IP_TYPE(IP_TYPE_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
				NULL;
	   END;

	   --SN_BOM_LOWER	
	   BEGIN
		Execute Immediate 'ALTER TABLE SN_BOM_LOWER ADD CONSTRAINT SN_BOM_LOWER_PK PRIMARY KEY (SN_BOM_LOWER_PK)';
		EXCEPTION
		WHEN primary_key_exist THEN
			NULL;
	   END;
	   
	    -- SN_BOM_LOWER_EXT
	   DELETE FROM SN_BOM_LOWER_EXT ext WHERE ext.SN_BOM_LOWER_PK NOT IN ( SELECT tbl.SN_BOM_LOWER_PK FROM SN_BOM_LOWER tbl );
	   BEGIN
	       SELECT count(*) into v_fk_exists FROM all_constraints 
			  WHERE upper(table_name) = 'SN_BOM_LOWER_EXT' 
			  AND CONSTRAINT_TYPE = 'R'
			  AND OWNER = (
			  	select sys_context( 'userenv', 'current_schema' ) from dual
			  );
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE SN_BOM_LOWER_EXT ADD CONSTRAINT FK_SN_BOM_LOWER_EXT FOREIGN KEY (SN_BOM_LOWER_PK) REFERENCES SN_BOM_LOWER(SN_BOM_LOWER_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
				NULL;
	   END;
	   
	   -- SN_LOWER_LEVEL_EXT
	   DELETE FROM SN_LOWER_LEVEL_EXT ext WHERE ext.SN_LOWER_LEVEL_PK NOT IN ( SELECT tbl.SN_LOWER_LEVEL_PK FROM SN_LOWER_LEVEL tbl );
	   BEGIN
	       SELECT count(*) into v_fk_exists FROM all_constraints 
			  WHERE upper(table_name) = 'SN_LOWER_LEVEL_EXT' 
			  AND CONSTRAINT_TYPE = 'R'
			  AND OWNER = (
			  	select sys_context( 'userenv', 'current_schema' ) from dual
			  );
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE SN_LOWER_LEVEL_EXT ADD CONSTRAINT FK_SN_LOWER_LEVEL_EXT FOREIGN KEY (SN_LOWER_LEVEL_PK) REFERENCES SN_LOWER_LEVEL(SN_LOWER_LEVEL_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
				NULL;
	   END;
	   
	   -- SN_SETUP_EXT
	   DELETE FROM SN_SETUP_EXT ext WHERE ext.SN_SETUP_PK NOT IN ( SELECT tbl.SN_SETUP_PK FROM SN_SETUP tbl );
	   BEGIN
	       SELECT count(*) into v_fk_exists FROM all_constraints 
			  WHERE upper(table_name) = 'SN_SETUP_EXT' 
			  AND CONSTRAINT_TYPE = 'R'
			  AND OWNER = (
			  	select sys_context( 'userenv', 'current_schema' ) from dual
			  );
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE SN_SETUP_EXT ADD CONSTRAINT FK_SN_SETUP_EXT FOREIGN KEY (SN_SETUP_PK) REFERENCES SN_SETUP(SN_SETUP_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
				NULL;
	   END;
	   
	   
	   -- G_AUTO_LEVEL_EXT
	   DELETE FROM G_AUTO_LEVEL_EXT ext WHERE ext.G_AUTO_LEVEL_PK NOT IN ( SELECT tbl.G_AUTO_LEVEL_PK FROM G_AUTO_LEVEL tbl );
	   BEGIN
	       SELECT count(*) into v_fk_exists FROM all_constraints 
			  WHERE upper(table_name) = 'G_AUTO_LEVEL_EXT' 
			  AND CONSTRAINT_TYPE = 'R'
			  AND OWNER = (
			  	select sys_context( 'userenv', 'current_schema' ) from dual
			  );
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE G_AUTO_LEVEL_EXT ADD CONSTRAINT FK_G_AUTO_LEVEL_EXT FOREIGN KEY (G_AUTO_LEVEL_PK) REFERENCES G_AUTO_LEVEL(G_AUTO_LEVEL_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
				NULL;
	   END;


	   -- G_BUSINESS_UNIT_EXT
	   DELETE FROM G_BUSINESS_UNIT_EXT ext WHERE ext.G_BUSINESS_UNIT_PK NOT IN ( SELECT tbl.G_BUSINESS_UNIT_PK FROM G_BUSINESS_UNIT tbl );
	   BEGIN
	       SELECT count(*) into v_fk_exists FROM all_constraints 
			  WHERE upper(table_name) = 'G_BUSINESS_UNIT_EXT' 
			  AND CONSTRAINT_TYPE = 'R'
			  AND OWNER = (
			  	select sys_context( 'userenv', 'current_schema' ) from dual
			  );
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE G_BUSINESS_UNIT_EXT ADD CONSTRAINT FK_G_BUSINESS_UNIT_EXT FOREIGN KEY (G_BUSINESS_UNIT_PK) REFERENCES G_BUSINESS_UNIT(G_BUSINESS_UNIT_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
				NULL;
	   END;
		
	
	   -- NC_PWADMIN_EXT
	   DELETE FROM NC_PWADMIN_EXT ext WHERE ext.NC_PWADMIN_PK NOT IN ( SELECT tbl.NC_PWADMIN_PK FROM NC_PWADMIN tbl );
	   BEGIN
	       SELECT count(*) into v_fk_exists FROM all_constraints 
			  WHERE upper(table_name) = 'NC_PWADMIN_EXT' 
			  AND CONSTRAINT_TYPE = 'R'
			  AND OWNER = (
			  	select sys_context( 'userenv', 'current_schema' ) from dual
			  );
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE NC_PWADMIN_EXT ADD CONSTRAINT FK_NC_PWADMIN_EXT FOREIGN KEY (NC_PWADMIN_PK) REFERENCES NC_PWADMIN(NC_PWADMIN_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
				NULL;
	   END;


	   -- NC_TYPE_EXT
	   DELETE FROM NC_TYPE_EXT ext WHERE ext.NC_TYPE_PK NOT IN ( SELECT tbl.NC_TYPE_PK FROM NC_TYPE tbl );
	   BEGIN
	       SELECT count(*) into v_fk_exists FROM all_constraints 
			  WHERE upper(table_name) = 'NC_TYPE_EXT' 
			  AND CONSTRAINT_TYPE = 'R'
			  AND OWNER = (
			  	select sys_context( 'userenv', 'current_schema' ) from dual
			  );
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE NC_TYPE_EXT ADD CONSTRAINT FK_NC_TYPE_EXT FOREIGN KEY (NC_TYPE_PK) REFERENCES NC_TYPE(NC_TYPE_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
				NULL;
	   END;



	   -- NC_TYPE_EXT_HIST
	   DELETE FROM NC_TYPE_EXT_HIST ext WHERE ext.NC_TYPE_HIST_PK NOT IN ( SELECT tbl.NC_TYPE_HIST_PK FROM NC_TYPE_HIST tbl );
	   BEGIN
	       SELECT count(*) into v_fk_exists FROM all_constraints 
			  WHERE upper(table_name) = 'NC_TYPE_EXT_HIST' 
			  AND CONSTRAINT_TYPE = 'R'
			  AND OWNER = (
			  	select sys_context( 'userenv', 'current_schema' ) from dual
			  );
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE NC_TYPE_EXT_HIST ADD CONSTRAINT FK_NC_TYPE_EXT_HIST FOREIGN KEY (NC_TYPE_HIST_PK) REFERENCES NC_TYPE_HIST(NC_TYPE_HIST_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
				NULL;
	   END;



	   -- SR_PART_NUM_STATUS_AUDIT_EXT
	   DELETE FROM SR_PART_NUM_STATUS_AUDIT_EXT ext WHERE ext.SR_PART_NUM_STATUS_AUDIT_PK NOT IN ( SELECT tbl.SR_PART_NUM_STATUS_AUDIT_PK FROM SR_PART_NUMBER_STATUS_AUDIT tbl );
	   BEGIN
	       SELECT count(*) into v_fk_exists FROM all_constraints 
			  WHERE upper(table_name) = 'SR_PART_NUM_STATUS_AUDIT_EXT' 
			  AND CONSTRAINT_TYPE = 'R'
			  AND OWNER = (
			  	select sys_context( 'userenv', 'current_schema' ) from dual
			  );
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE SR_PART_NUM_STATUS_AUDIT_EXT ADD CONSTRAINT FK_SR_PART_NUM_STATUS_AUDIT_EXT FOREIGN KEY (SR_PART_NUM_STATUS_AUDIT_PK) REFERENCES SR_PART_NUMBER_STATUS_AUDIT(SR_PART_NUM_STATUS_AUDIT_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
				NULL;
	   END;



	   -- SR_PN_CERT_AUDIT_EXT
	   DELETE FROM SR_PN_CERT_AUDIT_EXT ext WHERE ext.SR_PN_CERT_AUDIT_PK NOT IN ( SELECT tbl.SR_PN_CERT_AUDIT_PK FROM SR_PN_CERT_AUDIT tbl );
	   BEGIN
	       SELECT count(*) into v_fk_exists FROM all_constraints 
			  WHERE upper(table_name) = 'SR_PN_CERT_AUDIT_EXT' 
			  AND CONSTRAINT_TYPE = 'R'
			  AND OWNER = (
			  	select sys_context( 'userenv', 'current_schema' ) from dual
			  );
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE SR_PN_CERT_AUDIT_EXT ADD CONSTRAINT FK_SR_PN_CERT_AUDIT_EXT FOREIGN KEY (SR_PN_CERT_AUDIT_PK) REFERENCES SR_PN_CERT_AUDIT(SR_PN_CERT_AUDIT_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
				NULL;
	   END;



	   -- SR_COMM_STATUS_AUDIT_EXT
	   DELETE FROM SR_COMM_STATUS_AUDIT_EXT ext WHERE ext.SR_COMMODITY_STATUS_AUDIT_PK NOT IN ( SELECT tbl.SR_COMMODITY_STATUS_AUDIT_PK FROM SR_COMMODITY_STATUS_AUDIT tbl );
	   BEGIN
	       SELECT count(*) into v_fk_exists FROM all_constraints 
			  WHERE upper(table_name) = 'SR_COMM_STATUS_AUDIT_EXT' 
			  AND CONSTRAINT_TYPE = 'R'
			  AND OWNER = (
			  	select sys_context( 'userenv', 'current_schema' ) from dual
			  );
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE SR_COMM_STATUS_AUDIT_EXT ADD CONSTRAINT FK_SR_COMM_STATUS_AUDIT_EXT FOREIGN KEY (SR_COMMODITY_STATUS_AUDIT_PK) REFERENCES SR_COMMODITY_STATUS_AUDIT(SR_COMMODITY_STATUS_AUDIT_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
				NULL;
	   END;



		--SR_PART_NUM_STATUS_AUDIT_EXT
		DELETE FROM SR_PART_NUM_STATUS_AUDIT_EXT ext WHERE ext.SR_PART_NUM_STATUS_AUDIT_PK NOT IN ( SELECT tbl.SR_PART_NUM_STATUS_AUDIT_PK FROM SR_PART_NUMBER_STATUS_AUDIT tbl );
		BEGIN
	       SELECT count(*) into v_fk_exists FROM all_constraints 
			  WHERE upper(table_name) = 'SR_PART_NUM_STATUS_AUDIT_EXT' 
			  AND CONSTRAINT_TYPE = 'R'
			  AND OWNER = (
			  	select sys_context( 'userenv', 'current_schema' ) from dual
			  );
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE SR_PART_NUM_STATUS_AUDIT_EXT ADD CONSTRAINT FK_SR_PART_NUM_STATUS_AUDIT_EXT FOREIGN KEY (SR_PART_NUM_STATUS_AUDIT_PK) REFERENCES SR_PART_NUMBER_STATUS_AUDIT(SR_PART_NUM_STATUS_AUDIT_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
				NULL;
	   END;

	
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;
    end;
  End If;	 
END;
/

Exit;
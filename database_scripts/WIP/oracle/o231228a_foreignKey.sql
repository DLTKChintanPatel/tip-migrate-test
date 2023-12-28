/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 10/11/2023
   versions: 10.17.1
   issue: 2019372
   desc:  Add G_PROGRAM_CODE_REL_PK as an non-clustered unique index  in G_PROGRAM_CODE_REL table.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  table_does_not_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_does_not_exist, -942);
  v_fk_exists number := 0;  
BEGIN
  filename := 'o231011e';
  res := update_begin_step(filename, '10.17.1');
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
	
		
	   -- SN_BOM_LOWER_EXT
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
	   
	   -- SR_COMM_STATUS_AUDIT_EXT
	   BEGIN
	       SELECT count(*) into v_fk_exists FROM all_constraints 
			  WHERE upper(table_name) = 'SR_COMM_STATUS_AUDIT_EXT' 
			  AND CONSTRAINT_TYPE = 'R'
			  AND OWNER = (
			  	select sys_context( 'userenv', 'current_schema' ) from dual
			  );
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE SR_COMM_STATUS_AUDIT_EXT ADD CONSTRAINT FK_SR_COMM_STATUS_AUDIT_EXT FOREIGN KEY (SR_COMMODITY_STATUS_AUDIT_PK) REFERENCES SR_COMM_STATUS_AUDIT(SR_COMMODITY_STATUS_AUDIT_PK)';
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
/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Chintan
       date: 01/17/2024
   versions: 10.18
      issue: 2069442
       desc: Add foreign key constraint to these table: G_DM_CUSTOMER_REL, G_VENDOR_SUBTIERS, G_VENDOR_SUBTIERS_HIST, G_HOST_TRANS_DISP
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt INTEGER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  table_does_not_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_does_not_exist, -942);
  v_fk_exists number := 0;
BEGIN
  filename := 'o240117a';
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


															--- G_DM_CUSTOMER_REL ---
															
	   BEGIN
	   		SELECT count(*) into v_fk_exists FROM all_cons_columns a
				JOIN all_constraints c ON a.owner = c.owner  
					AND a.OWNER = (select sys_context( 'userenv', 'current_schema' ) from dual)  
					AND a.constraint_name = c.constraint_name
				WHERE c.constraint_type = 'R'
				AND a.column_name = 'G_CUSTOMER_PK'
				AND a.table_name = 'G_DM_CUSTOMER_REL';
				
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE G_DM_CUSTOMER_REL ADD CONSTRAINT FK_DMRELTOCUSTOMER FOREIGN KEY (G_CUSTOMER_PK) REFERENCES G_CUSTOMER(G_CUSTOMER_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
				NULL;
			
	   END;
	   
	   BEGIN
	   		SELECT count(*) into v_fk_exists FROM all_cons_columns a
				JOIN all_constraints c ON a.owner = c.owner  
					AND a.OWNER = (select sys_context( 'userenv', 'current_schema' ) from dual)  
					AND a.constraint_name = c.constraint_name
				WHERE c.constraint_type = 'R'
				AND a.column_name = 'DM_DOCUMENT_PK'
				AND a.table_name = 'G_DM_CUSTOMER_REL';
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE G_DM_CUSTOMER_REL ADD CONSTRAINT FK_DMRELTODOCUMENT FOREIGN KEY (DM_DOCUMENT_PK) REFERENCES DM_DOCUMENT(DM_DOCUMENT_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
				NULL;
			
	   END;
	   
															--- G_VENDOR_SUBTIERS ---
															
	   BEGIN
	   		SELECT count(*) into v_fk_exists FROM all_cons_columns a
				JOIN all_constraints c ON a.owner = c.owner  
					AND a.OWNER = (select sys_context( 'userenv', 'current_schema' ) from dual)  
					AND a.constraint_name = c.constraint_name
				WHERE c.constraint_type = 'R'
				AND a.column_name = 'G_VENDOR_SITES_PK'
				AND a.table_name = 'G_VENDOR_SUBTIERS';
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE G_VENDOR_SUBTIERS ADD CONSTRAINT FK_SUBTIERSITES FOREIGN KEY (G_VENDOR_SITES_PK) REFERENCES G_VENDOR_SITES(G_VENDOR_SITES_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
				NULL;
			
	   END;
	   
	   
	   BEGIN
	   		SELECT count(*) into v_fk_exists FROM all_cons_columns a
				JOIN all_constraints c ON a.owner = c.owner  
					AND a.OWNER = (select sys_context( 'userenv', 'current_schema' ) from dual)  
					AND a.constraint_name = c.constraint_name
				WHERE c.constraint_type = 'R'
				AND a.column_name = 'G_VENDOR_PK'
				AND a.table_name = 'G_VENDOR_SUBTIERS';
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE G_VENDOR_SUBTIERS ADD CONSTRAINT FK_SUBTIERSTOVENDORS FOREIGN KEY (G_VENDOR_PK) REFERENCES G_VENDOR(G_VENDOR_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
				NULL;
			
	   END;
	   

															--- G_VENDOR_SUBTIERS_HIST ---
	
		
	   BEGIN
	   		SELECT count(*) into v_fk_exists FROM all_cons_columns a
				JOIN all_constraints c ON a.owner = c.owner  
					AND a.OWNER = (select sys_context( 'userenv', 'current_schema' ) from dual)  
					AND a.constraint_name = c.constraint_name
				WHERE c.constraint_type = 'R'
				AND a.column_name = 'G_VENDOR_SITES_PK'
				AND a.table_name = 'G_VENDOR_SUBTIERS_HIST';
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE G_VENDOR_SUBTIERS_HIST ADD CONSTRAINT FK_SUBTIERSITES_HIST FOREIGN KEY (G_VENDOR_SITES_PK) REFERENCES G_VENDOR_SITES(G_VENDOR_SITES_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
				NULL;
			
	   END;
	   
	   
	   BEGIN
	   		SELECT count(*) into v_fk_exists FROM all_cons_columns a
				JOIN all_constraints c ON a.owner = c.owner  
					AND a.OWNER = (select sys_context( 'userenv', 'current_schema' ) from dual)  
					AND a.constraint_name = c.constraint_name
				WHERE c.constraint_type = 'R'
				AND a.column_name = 'G_VENDOR_PK'
				AND a.table_name = 'G_VENDOR_SUBTIERS_HIST';
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE G_VENDOR_SUBTIERS_HIST ADD CONSTRAINT FK_SUBTIERSTOVENDORS_HIST FOREIGN KEY (G_VENDOR_PK) REFERENCES G_VENDOR(G_VENDOR_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
				NULL;
			
	   END;
	   
	   
	   
															--- G_HOST_TRANS_DISP ---
															
	   BEGIN
	   		SELECT count(*) into v_fk_exists FROM all_cons_columns a
				JOIN all_constraints c ON a.owner = c.owner  
					AND a.OWNER = (select sys_context( 'userenv', 'current_schema' ) from dual)  
					AND a.constraint_name = c.constraint_name
				WHERE c.constraint_type = 'R'
				AND a.column_name = 'G_HOST_TRANS_PK'
				AND a.table_name = 'G_HOST_TRANS_DISP';
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE G_HOST_TRANS_DISP ADD CONSTRAINT FK_G_HOST_TRANS FOREIGN KEY (G_HOST_TRANS_PK) REFERENCES G_HOST_TRANS(G_HOST_TRANS_PK)';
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
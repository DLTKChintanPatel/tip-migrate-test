/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Chintan
       date: 01/17/2024
   versions: 10.18
      issue: 2069442
       desc: Add foreign key constraint to these table: G_DM_CUSTOMER_REL, G_VENDOR_SUBTIERS, G_VENDOR_SUBTIERS_HIST, G_HOST_TRANS_DISP
*/

DECLARE @filename varchar(10)
DECLARE @res int
DECLARE @cnt int
select @filename = 'm240117a'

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
															--- G_DM_CUSTOMER_REL ---
							
	if Not exists (SELECT * 
			FROM 
				sys.foreign_keys AS fk
			INNER JOIN 
				sys.foreign_key_columns AS fkc ON fkc.constraint_object_id = fk.object_id
			INNER JOIN 
				sys.columns AS cpa ON fkc.parent_object_id = cpa.object_id AND fkc.parent_column_id = cpa.column_id
			INNER JOIN 
				sys.columns AS cref ON fkc.referenced_object_id = cref.object_id AND fkc.referenced_column_id = cref.column_id
			WHERE 
				cpa.name = 'G_CUSTOMER_PK' AND OBJECT_NAME(fk.parent_object_id) = 'G_DM_CUSTOMER_REL';)
		ALTER TABLE G_DM_CUSTOMER_REL ADD CONSTRAINT FK_DMRELTOCUSTOMER FOREIGN KEY (G_CUSTOMER_PK) REFERENCES G_CUSTOMER(G_CUSTOMER_PK);
		
	
	if Not exists (SELECT * 
			FROM 
				sys.foreign_keys AS fk
			INNER JOIN 
				sys.foreign_key_columns AS fkc ON fkc.constraint_object_id = fk.object_id
			INNER JOIN 
				sys.columns AS cpa ON fkc.parent_object_id = cpa.object_id AND fkc.parent_column_id = cpa.column_id
			INNER JOIN 
				sys.columns AS cref ON fkc.referenced_object_id = cref.object_id AND fkc.referenced_column_id = cref.column_id
			WHERE 
				cpa.name = 'DM_DOCUMENT_PK' AND OBJECT_NAME(fk.parent_object_id) = 'G_DM_CUSTOMER_REL';)
		ALTER TABLE G_DM_CUSTOMER_REL ADD CONSTRAINT FK_DMRELTODOCUMENT FOREIGN KEY (DM_DOCUMENT_PK) REFERENCES DM_DOCUMENT(DM_DOCUMENT_PK);
		
		
		
															--- G_VENDOR_SUBTIERS ---	
															
	if Not exists (SELECT * 
			FROM 
				sys.foreign_keys AS fk
			INNER JOIN 
				sys.foreign_key_columns AS fkc ON fkc.constraint_object_id = fk.object_id
			INNER JOIN 
				sys.columns AS cpa ON fkc.parent_object_id = cpa.object_id AND fkc.parent_column_id = cpa.column_id
			INNER JOIN 
				sys.columns AS cref ON fkc.referenced_object_id = cref.object_id AND fkc.referenced_column_id = cref.column_id
			WHERE 
				cpa.name = 'G_VENDOR_SITES_PK' AND OBJECT_NAME(fk.parent_object_id) = 'G_VENDOR_SUBTIERS';)
		ALTER TABLE G_VENDOR_SUBTIERS ADD CONSTRAINT FK_SUBTIERSITES FOREIGN KEY (G_VENDOR_SITES_PK) REFERENCES G_VENDOR_SITES(G_VENDOR_SITES_PK);


	if Not exists (SELECT * 
			FROM 
				sys.foreign_keys AS fk
			INNER JOIN 
				sys.foreign_key_columns AS fkc ON fkc.constraint_object_id = fk.object_id
			INNER JOIN 
				sys.columns AS cpa ON fkc.parent_object_id = cpa.object_id AND fkc.parent_column_id = cpa.column_id
			INNER JOIN 
				sys.columns AS cref ON fkc.referenced_object_id = cref.object_id AND fkc.referenced_column_id = cref.column_id
			WHERE 
				cpa.name = 'G_VENDOR_PK' AND OBJECT_NAME(fk.parent_object_id) = 'G_VENDOR_SUBTIERS';)
		ALTER TABLE G_VENDOR_SUBTIERS ADD CONSTRAINT FK_SUBTIERSTOVENDORS FOREIGN KEY (G_VENDOR_PK) REFERENCES G_VENDOR(G_VENDOR_PK);


		
															--- G_VENDOR_SUBTIERS_HIST ---
															
	if Not exists (SELECT * 
			FROM 
				sys.foreign_keys AS fk
			INNER JOIN 
				sys.foreign_key_columns AS fkc ON fkc.constraint_object_id = fk.object_id
			INNER JOIN 
				sys.columns AS cpa ON fkc.parent_object_id = cpa.object_id AND fkc.parent_column_id = cpa.column_id
			INNER JOIN 
				sys.columns AS cref ON fkc.referenced_object_id = cref.object_id AND fkc.referenced_column_id = cref.column_id
			WHERE 
				cpa.name = 'G_VENDOR_SITES_PK' AND OBJECT_NAME(fk.parent_object_id) = 'G_VENDOR_SUBTIERS_HIST';)
		ALTER TABLE G_VENDOR_SUBTIERS_HIST ADD CONSTRAINT FK_SUBTIERSITES_HIST FOREIGN KEY (G_VENDOR_SITES_PK) REFERENCES G_VENDOR_SITES(G_VENDOR_SITES_PK);


	if Not exists (SELECT * 
			FROM 
				sys.foreign_keys AS fk
			INNER JOIN 
				sys.foreign_key_columns AS fkc ON fkc.constraint_object_id = fk.object_id
			INNER JOIN 
				sys.columns AS cpa ON fkc.parent_object_id = cpa.object_id AND fkc.parent_column_id = cpa.column_id
			INNER JOIN 
				sys.columns AS cref ON fkc.referenced_object_id = cref.object_id AND fkc.referenced_column_id = cref.column_id
			WHERE 
				cpa.name = 'G_VENDOR_PK' AND OBJECT_NAME(fk.parent_object_id) = 'G_VENDOR_SUBTIERS_HIST';)
		ALTER TABLE G_VENDOR_SUBTIERS_HIST ADD CONSTRAINT FK_SUBTIERSTOVENDORS_HIST FOREIGN KEY (G_VENDOR_PK) REFERENCES G_VENDOR(G_VENDOR_PK);		
															

															--- G_HOST_TRANS_DISP ---

	if Not exists (SELECT * 
			FROM 
				sys.foreign_keys AS fk
			INNER JOIN 
				sys.foreign_key_columns AS fkc ON fkc.constraint_object_id = fk.object_id
			INNER JOIN 
				sys.columns AS cpa ON fkc.parent_object_id = cpa.object_id AND fkc.parent_column_id = cpa.column_id
			INNER JOIN 
				sys.columns AS cref ON fkc.referenced_object_id = cref.object_id AND fkc.referenced_column_id = cref.column_id
			WHERE 
				cpa.name = 'G_HOST_TRANS_DISP' AND OBJECT_NAME(fk.parent_object_id) = 'G_HOST_TRANS_PK';)
		ALTER TABLE G_HOST_TRANS_DISP ADD CONSTRAINT FK_G_HOST_TRANS FOREIGN KEY (G_HOST_TRANS_PK) REFERENCES G_HOST_TRANS(G_HOST_TRANS_PK);	

		
	-- ----------------------------------------------------------------------
	-- This EXECUTE MUST be here to prevent this batch from running again
	-- ----------------------------------------------------------------------
  execute update_end_step @p_update_filename = @filename;
end
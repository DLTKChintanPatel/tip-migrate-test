/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
   mods by: Enosis
   date: 10/29/2024
   versions: 10.19
   issue: 2059249
   desc:  script to add indexes
*/

DECLARE 
  filename varchar(10);
  cName varchar2(255 char);
  res NUMBER;
  object_exists EXCEPTION;
  object_not_exists EXCEPTION;
  column_list_indexed EXCEPTION;
  duplicate_keys_found EXCEPTION;
  no_data_found EXCEPTION;
  primary_key_exist EXCEPTION;

  PRAGMA EXCEPTION_INIT(object_exists, -955);
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
  PRAGMA EXCEPTION_INIT(column_list_indexed, -1408);
  PRAGMA EXCEPTION_INIT(duplicate_keys_found, -1452);
  PRAGMA EXCEPTION_INIT(no_data_found, 100);
  PRAGMA EXCEPTION_INIT(primary_key_exist, -2260);

BEGIN
  filename := 'o241029a';
  res := update_begin_step(filename, '10.19');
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

		
		--G_ITEM_MASTER_EXT_AUDIT
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX G_ITEM_MASTER_EXT_AUDIT0001';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX G_ITEM_MASTER_EXT_AUDIT001 ON G_ITEM_MASTER_EXT_AUDIT (G_ITEM_MASTER_AUDIT_PK)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;


        BEGIN
		    Execute IMMEDIATE 'DROP INDEX G_ITEM_MASTER_EXT_AUDIT0002';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		BEGIN
            Execute IMMEDIATE 'CREATE INDEX G_ITEM_MASTER_EXT_AUDIT002 ON G_ITEM_MASTER_EXT_AUDIT (PART_NUMBER, BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
        WHEN column_list_indexed THEN
            NULL;
        END;



        -- NC_GENERIC_POP13
        BEGIN
        SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
        WHERE x.TABLE_NAME = 'NC_GENERIC_POP13' AND x.CONSTRAINT_TYPE = 'P';
            EXECUTE IMMEDIATE 'alter table NC_GENERIC_POP13 drop constraint "' || cName || '"';
        EXCEPTION
        WHEN no_data_found THEN
            NULL;
        END;

        BEGIN
        Execute IMMEDIATE 'DROP INDEX NC_GENERIC_POP13_PK';
        EXCEPTION
        WHEN object_not_exists THEN
            NULL;
        END;
        
        BEGIN
        Execute Immediate 'ALTER TABLE NC_GENERIC_POP13 ADD CONSTRAINT NC_GENERIC_POP13_PK PRIMARY KEY (NC_GENERIC_POP13_PK)';
        EXCEPTION
        WHEN primary_key_exist THEN
            NULL;
        END;
        
        
        
        -- NC_GENERIC_POP13_HIST
        BEGIN
        SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
        WHERE x.TABLE_NAME = 'NC_GENERIC_POP13_HIST' AND x.CONSTRAINT_TYPE = 'P';
            EXECUTE IMMEDIATE 'alter table NC_GENERIC_POP13_HIST drop constraint "' || cName || '"';
        EXCEPTION
        WHEN no_data_found THEN
            NULL;
        END;

        BEGIN
        Execute IMMEDIATE 'DROP INDEX NC_GENERIC_POP13_HIST_PK';
        EXCEPTION
        WHEN object_not_exists THEN
            NULL;
        END;
        
        BEGIN
        Execute Immediate 'ALTER TABLE NC_GENERIC_POP13_HIST ADD CONSTRAINT NC_GENERIC_POP13_HIST_PK PRIMARY KEY (NC_GENERIC_POP13_HIST_PK)';
        EXCEPTION
        WHEN primary_key_exist THEN
            NULL;
        END;




        -- NC_PD_POPUP
        BEGIN
        SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
        WHERE x.TABLE_NAME = 'NC_PD_POPUP' AND x.CONSTRAINT_TYPE = 'P';
            EXECUTE IMMEDIATE 'alter table NC_PD_POPUP drop constraint "' || cName || '"';
        EXCEPTION
        WHEN no_data_found THEN
            NULL;
        END;

        BEGIN
        Execute IMMEDIATE 'DROP INDEX NC_PD_POPUP_PK';
        EXCEPTION
        WHEN object_not_exists THEN
            NULL;
        END;
        
        BEGIN
        Execute Immediate 'ALTER TABLE NC_PD_POPUP ADD CONSTRAINT NC_PD_POPUP_PK PRIMARY KEY (NC_PD_POPUP_PK)';
        EXCEPTION
        WHEN primary_key_exist THEN
            NULL;
        END;


        -- NC_GENERIC_POP5
        BEGIN
        SELECT x.CONSTRAINT_NAME INTO cName FROM user_constraints x
        WHERE x.TABLE_NAME = 'NC_GENERIC_POP5' AND x.CONSTRAINT_TYPE = 'P';
            EXECUTE IMMEDIATE 'alter table NC_GENERIC_POP5 drop constraint "' || cName || '"';
        EXCEPTION
        WHEN no_data_found THEN
            NULL;
        END;

        BEGIN
        Execute IMMEDIATE 'DROP INDEX NC_GENERIC_POP5_PK';
        EXCEPTION
        WHEN object_not_exists THEN
            NULL;
        END;
        
        BEGIN
        Execute Immediate 'ALTER TABLE NC_GENERIC_POP5 ADD CONSTRAINT NC_GENERIC_POP5_PK PRIMARY KEY (NC_GENERIC_POP5_PK)';
        EXCEPTION
        WHEN primary_key_exist THEN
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
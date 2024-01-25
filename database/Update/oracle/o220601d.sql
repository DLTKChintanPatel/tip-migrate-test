/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 06/01/2022
   versions: WEB
      issue: TWJ-8052
       desc: Remove login Id unique CONSTANT.
*/
DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  duplicate_column_name EXCEPTION;
  PRAGMA EXCEPTION_INIT(duplicate_column_name, -957);
BEGIN
  filename := 'o220601d';
  res := update_begin_step(filename, '10.0.0.17');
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
		BEGIN
		Execute Immediate
		'alter table AC_ID_SUPPLIER_REL add LOGINID_2 varchar2(8 char)';
	    EXCEPTION
		WHEN column_exists THEN
			NULL;
		END;
		
		EXECUTE IMMEDIATE
		'UPDATE AC_ID_SUPPLIER_REL SET LOGINID_2 = LOGINID';

        BEGIN
        Execute Immediate
            'alter table AC_ID_SUPPLIER_REL modify LOGINID_2 varchar2(8 char) NOT NULL';
        EXCEPTION
                WHEN column_not_exists THEN
                    NULL;
        END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE AC_ID_SUPPLIER_REL DROP COLUMN LOGINID';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
        Execute Immediate 'ALTER TABLE AC_ID_SUPPLIER_REL RENAME COLUMN LOGINID_2 TO LOGINID';
        EXCEPTION
		WHEN column_not_exists THEN
		  NULL;
        WHEN duplicate_column_name THEN
             NULL;
        END;
		
		BEGIN
		Execute Immediate 'CREATE UNIQUE INDEX ACIDSUPPLIERREL001 ON AC_ID_SUPPLIER_REL (LOGINID, SUPPLIER_NUMBER, SITE_CODE, BUSINESS_UNIT)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
		Execute Immediate
		'alter table AC_ID_SUPPLIER_REL_AUDIT add LOGINID_2 varchar2(8 char)';
	    EXCEPTION
		WHEN column_exists THEN
			NULL;
		END;
		
		EXECUTE IMMEDIATE
		'UPDATE AC_ID_SUPPLIER_REL_AUDIT SET LOGINID_2 = LOGINID';

        BEGIN
        Execute Immediate
            'alter table AC_ID_SUPPLIER_REL_AUDIT modify LOGINID_2 varchar2(8 char) NOT NULL';
        EXCEPTION
                WHEN column_not_exists THEN
                    NULL;
        END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE AC_ID_SUPPLIER_REL_AUDIT DROP COLUMN LOGINID';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
        Execute Immediate 'ALTER TABLE AC_ID_SUPPLIER_REL_AUDIT RENAME COLUMN LOGINID_2 TO LOGINID';
        EXCEPTION
		WHEN column_not_exists THEN
		  NULL;
        WHEN duplicate_column_name THEN
             NULL;
        END;
		
		BEGIN
		Execute Immediate
			'CREATE INDEX ACIDSUPPLIERRELAUDIT001 ON AC_ID_SUPPLIER_REL_AUDIT (LOGINID, BUSINESS_UNIT) ';
		EXCEPTION
		  WHEN object_exists THEN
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

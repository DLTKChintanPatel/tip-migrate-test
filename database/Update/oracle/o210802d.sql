/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
   mods by: Enosis
   date: 08/02/2021
   versions: 10.0.0.15
   issue: TWJ-1682
   desc: Updated column length,Nullability, Droping unnecessary columns.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(already_null, -1451);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  already_not_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(already_not_null, -1442);
BEGIN
  filename := 'o210802d';
  res := update_begin_step(filename, '10.0.0.16');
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

		Execute Immediate 'UPDATE AC_ID_ASSOCIATION SET ASSOCIATION = ''N/A'' WHERE ASSOCIATION IS NULL';
        BEGIN
            Execute Immediate 'ALTER TABLE AC_ID_ASSOCIATION MODIFY ASSOCIATION VARCHAR2(12 CHAR) NOT NULL';
        EXCEPTION
        WHEN already_not_null THEN
            NULL;
        END;

		Execute Immediate 'UPDATE AC_ID_ASSOCIATION_AUDIT SET ASSOCIATION = ''N/A'' WHERE ASSOCIATION IS NULL';
        BEGIN
            Execute Immediate 'ALTER TABLE AC_ID_ASSOCIATION_AUDIT MODIFY ASSOCIATION VARCHAR2(12 CHAR) NOT NULL';
        EXCEPTION
        WHEN already_not_null THEN
            NULL;
        END;
		
		EXECUTE IMMEDIATE 'UPDATE DATA_SEGMENT_SUP_OVERRIDE SET DATE_APPROVED = systimestamp  WHERE DATE_APPROVED IS NULL';
		BEGIN
            Execute Immediate 'ALTER TABLE DATA_SEGMENT_SUP_OVERRIDE MODIFY DATE_APPROVED DATE NOT NULL';
        EXCEPTION
        WHEN already_not_null THEN
            NULL;
        END;
		
		BEGIN
            Execute Immediate 'ALTER TABLE FME_SUBSCRIPTION_RELATION MODIFY SUBSCRIPTION_IDENT VARCHAR2(20 CHAR)';
        EXCEPTION
        WHEN table_not_exists THEN
            NULL;
        END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT_DRAWING DROP COLUMN REVISION';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT_DRAWING DROP COLUMN R_STATUS';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT_DRAWING MODIFY DRAWING_FILE NOT NULL';
		EXCEPTION
		  WHEN already_not_null THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE G_CHAR_MANAGEMENT_DRAWING MODIFY FILE_NAME VARCHAR2(255 CHAR) NULL';
		EXCEPTION
		  WHEN already_null THEN
			NULL;
		END;
		
		Execute Immediate 'UPDATE G_INSP_SKILL_LEVEL SET SKILL_LEVEL = ''N/A'' WHERE SKILL_LEVEL IS NULL';
		BEGIN
            Execute Immediate 'ALTER TABLE G_INSP_SKILL_LEVEL MODIFY SKILL_LEVEL VARCHAR2(10 CHAR) NOT NULL';
        EXCEPTION
        WHEN already_not_null THEN
            NULL;
        END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE IP_PWADMIN DROP COLUMN ALLOW_EDIT_APPROVAL_GROUP ';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE SN_SETUP DROP COLUMN OVERWRITE_LL_DESIGN_REVISION';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
		  Execute Immediate 'ALTER TABLE SN_SETUP DROP COLUMN ACTIVATE_REV_DIFF_VALIDATION';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
		END;
		
		BEGIN
            Execute Immediate 'ALTER TABLE STG_INV_TRANSACTIONS MODIFY UNIT_OF_MEASURE VARCHAR2(10 CHAR)';
        EXCEPTION
        WHEN table_not_exists THEN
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
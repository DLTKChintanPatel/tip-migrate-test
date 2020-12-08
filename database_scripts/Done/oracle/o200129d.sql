/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Chintan
       date: 01/27/2020
   versions: 10.0.0.09
      issue: 38882
       desc: Add new columns REVISED_BY, DATE_REVISED,REVISION to SR_QIC_RANKS table and add new table SR_QIC_RANKS_AUDIT.     
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200129d';
  res := update_begin_step(filename, '10.0.0.10');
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
		  'ALTER TABLE SR_QIC_RANKS ADD REVISED_BY VARCHAR2(20 char)'; 
        EXCEPTION
        WHEN column_exists THEN
          NULL;
        END;
		
		BEGIN
		  Execute Immediate
		  'ALTER TABLE SR_QIC_RANKS ADD DATE_REVISED DATE'; 
        EXCEPTION
        WHEN column_exists THEN
          NULL;
        END;
		
		BEGIN
		  Execute Immediate
		  'ALTER TABLE SR_QIC_RANKS ADD REVISION NUMBER(10,0)';
        EXCEPTION
        WHEN column_exists THEN
          NULL;
        END;
		
		Execute Immediate
		'UPDATE SR_QIC_RANKS SET REVISION = 1 WHERE REVISION IS NULL';
		Execute Immediate
		'ALTER TABLE SR_QIC_RANKS MODIFY REVISION NUMBER(10,0) NOT NULL';

		Execute Immediate
		'CREATE TABLE SR_QIC_RANKS_AUDIT (
			SUPPLIER_NUMBER VARCHAR2(30 char) NOT NULL,
			QIC_CODE VARCHAR2(10 char) NOT NULL,
			QIC_WEIGHT NUMBER(10,0) NOT NULL,
			QIC_RANK NUMBER(10,0) NOT NULL,
			BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
			SR_CATEGORY VARCHAR2(30 char) NOT NULL,
			SITE_CODE VARCHAR2(15 char) NOT NULL,
			COMMENTS_MTSN NUMBER(10,0) NULL,
			ATTACHMENT_GRP NUMBER(10,0) NOT NULL,
			REVISED_BY VARCHAR2(20 char),
			DATE_REVISED DATE,
			REVISION NUMBER(10,0) NOT NULL
		)';
			
		Execute Immediate
		'CREATE UNIQUE INDEX SR_QIC_RANKS_AUDIT_PK ON SR_QIC_RANKS_AUDIT (BUSINESS_UNIT, SR_CATEGORY, SUPPLIER_NUMBER, QIC_CODE, SITE_CODE, REVISION)';

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;
	  
    end;
  End If;	 
END;
/

/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 02/09/2022
   versions: 10.0.0.17
   issue: TWJ-6313
   desc:  Create new table G_PROGRAM_CODE_REL and  G_PROGRAM_CODE_REL_AUDIT if not exists
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_exists exception;
  pragma exception_init(already_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o220209c';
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
		execute immediate 
		'CREATE TABLE G_PROGRAM_CODE_REL (
          LOGINID VARCHAR2(8) NOT NULL,
          PROGRAM_CODE VARCHAR2(20) NOT NULL,
          RECORD_STATUS VARCHAR2(10),
          BUSINESS_UNIT VARCHAR2(3) NOT NULL,
          G_PROGRAM_CODE_REL_PK NUMBER(10, 0) NOT NULL,
          DATE_MODIFIED DATE, 
	      WHO_MODIFIED VARCHAR2(8),
          CONSTRAINT G_PROGRAM_CODE_REL_PK PRIMARY KEY (G_PROGRAM_CODE_REL_PK)
			)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 
      'CREATE UNIQUE INDEX G_PROGRAM_CODE_REL_PK ON G_PROGRAM_CODE_REL (G_PROGRAM_CODE_REL_PK)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 
      'CREATE UNIQUE INDEX G_PROGRAM_CODE_REL001 ON G_PROGRAM_CODE_REL (BUSINESS_UNIT, LOGINID, PROGRAM_CODE)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
	  	  
		BEGIN
			execute immediate 
      'CREATE INDEX G_PROGRAM_CODE_REL002 ON G_PROGRAM_CODE_REL (BUSINESS_UNIT, LOGINID)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;

		BEGIN
			execute immediate 
      'CREATE INDEX G_PROGRAM_CODE_REL003 ON G_PROGRAM_CODE_REL (BUSINESS_UNIT, PROGRAM_CODE)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;

        BEGIN
			execute immediate 
      'CREATE SEQUENCE G_PROGRAM_CODE_REL_SEQ  MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 
      'CREATE OR REPLACE TRIGGER G_PROGRAM_CODE_REL_TRG BEFORE INSERT ON G_PROGRAM_CODE_REL FOR EACH ROW WHEN ((NEW.G_PROGRAM_CODE_REL_PK IS NULL) OR (NEW.G_PROGRAM_CODE_REL_PK < 1)) BEGIN :NEW.G_PROGRAM_CODE_REL_PK := G_PROGRAM_CODE_REL_SEQ.NEXTVAL; END;';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;









	BEGIN
		execute immediate 
		'CREATE TABLE G_PROGRAM_CODE_REL_AUDIT (
          LOGINID VARCHAR2(8) NOT NULL,
          PROGRAM_CODE VARCHAR2(20) NOT NULL,
          RECORD_STATUS VARCHAR2(10),
          BUSINESS_UNIT VARCHAR2(3) NOT NULL,
          G_PROGRAM_CODE_REL_AUDIT_PK NUMBER(10, 0) NOT NULL,
          DATE_MODIFIED DATE, 
	      WHO_MODIFIED VARCHAR2(8),
          CONSTRAINT G_PROGRAM_CODE_REL_AUDIT_PK PRIMARY KEY (G_PROGRAM_CODE_REL_AUDIT_PK)
			)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 
      'CREATE UNIQUE INDEX G_PROGRAM_CODE_REL_AUDIT_PK ON G_PROGRAM_CODE_REL_AUDIT (G_PROGRAM_CODE_REL_AUDIT_PK)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 
      'CREATE UNIQUE INDEX G_PROGRAM_CODE_REL_AUDIT001 ON G_PROGRAM_CODE_REL_AUDIT (BUSINESS_UNIT, LOGINID, PROGRAM_CODE)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
	  	  
		BEGIN
			execute immediate 
      'CREATE INDEX G_PROGRAM_CODE_REL_AUDIT002 ON G_PROGRAM_CODE_REL_AUDIT (BUSINESS_UNIT, LOGINID)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;

		BEGIN
			execute immediate 
      'CREATE INDEX G_PROGRAM_CODE_REL_AUDIT003 ON G_PROGRAM_CODE_REL_AUDIT (BUSINESS_UNIT, PROGRAM_CODE)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;

        BEGIN
			execute immediate 
      'CREATE SEQUENCE G_PROGRAM_CODE_REL_AUDIT_SEQ  MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 
      'CREATE OR REPLACE TRIGGER G_PROGRAM_CODE_REL_AUDIT_TRG BEFORE INSERT ON G_PROGRAM_CODE_REL_AUDIT FOR EACH ROW WHEN ((NEW.G_PROGRAM_CODE_REL_AUDIT_PK IS NULL) OR (NEW.G_PROGRAM_CODE_REL_AUDIT_PK < 1)) BEGIN :NEW.G_PROGRAM_CODE_REL_AUDIT_PK := G_PROGRAM_CODE_REL_AUDIT_SEQ.NEXTVAL; END;';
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
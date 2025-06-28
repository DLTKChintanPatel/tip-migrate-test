/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 09/22/2022
   versions: 10.0.0.17
   issue: TWJ-8125
   desc:  Create new table G_APPR_GRP_SUPP_REL and  G_APPR_GRP_SUPP_REL_AUDIT if not exists
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o220922a';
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
        
		'CREATE TABLE G_APPR_GRP_SUPP_REL (
          G_APPR_GRP_SUPP_REL_PK NUMBER(10, 0) NOT NULL,
          APPROVAL_GROUP VARCHAR2(8) NOT NULL,
          SUPPLIER_NUMBER VARCHAR2(30) NOT NULL,
          SITE_CODE VARCHAR2(15),
          BUSINESS_UNIT VARCHAR2(3) NOT NULL,
          DATE_MODIFIED DATE NOT NULL, 
	      WHO_MODIFIED VARCHAR2(8) NOT NULL,
          CONSTRAINT G_APPR_GRP_SUPP_REL_PK PRIMARY KEY (G_APPR_GRP_SUPP_REL_PK)
			)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 
      'CREATE UNIQUE INDEX G_APPR_GRP_SUPP_REL001 ON G_APPR_GRP_SUPP_REL (BUSINESS_UNIT, APPROVAL_GROUP, SUPPLIER_NUMBER, SITE_CODE)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
	  	  

        BEGIN
			execute immediate 
      'CREATE SEQUENCE G_APPR_GRP_SUPP_REL_SEQ  MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 
      'CREATE OR REPLACE TRIGGER G_APPR_GRP_SUPP_REL_TRG BEFORE INSERT ON G_APPR_GRP_SUPP_REL FOR EACH ROW WHEN ((NEW.G_APPR_GRP_SUPP_REL_PK IS NULL) OR (NEW.G_APPR_GRP_SUPP_REL_PK < 1)) BEGIN :NEW.G_APPR_GRP_SUPP_REL_PK := G_APPR_GRP_SUPP_REL_SEQ.NEXTVAL; END;';
		EXCEPTION
		  WHEN object_exists THEN NULL;
		  WHEN editionable_error THEN NULL;
		END;


	BEGIN
		execute immediate 
		'CREATE TABLE G_APPR_GRP_SUPP_REL_AUDIT (
          G_APPR_GRP_SUPP_REL_AUDIT_PK NUMBER(10, 0) NOT NULL,
          G_APPR_GRP_SUPP_REL_PK NUMBER(10, 0) NOT NULL,
          APPROVAL_GROUP VARCHAR2(8) NOT NULL,
          SUPPLIER_NUMBER VARCHAR2(30) NOT NULL,
          SITE_CODE VARCHAR2(15),
          BUSINESS_UNIT VARCHAR2(3) NOT NULL,
          DATE_MODIFIED DATE NOT NULL, 
	      WHO_MODIFIED VARCHAR2(8) NOT NULL,
          RECORD_STATUS VARCHAR2(10),
          CONSTRAINT G_APPR_GRP_SUPP_REL_AUDIT_PK PRIMARY KEY (G_APPR_GRP_SUPP_REL_AUDIT_PK)
			)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 
      'CREATE INDEX G_APPR_GRP_SUPP_REL_AUDIT001 ON G_APPR_GRP_SUPP_REL_AUDIT (BUSINESS_UNIT, APPROVAL_GROUP, SUPPLIER_NUMBER, SITE_CODE)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;

        BEGIN
			execute immediate 
      'CREATE SEQUENCE G_APPR_GRP_SUPP_REL_AUDIT_SEQ  MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 
      'CREATE OR REPLACE TRIGGER G_APPR_GRP_SUPP_REL_AUDIT_TRG BEFORE INSERT ON G_APPR_GRP_SUPP_REL_AUDIT FOR EACH ROW WHEN ((NEW.G_APPR_GRP_SUPP_REL_AUDIT_PK IS NULL) OR (NEW.G_APPR_GRP_SUPP_REL_AUDIT_PK < 1)) BEGIN :NEW.G_APPR_GRP_SUPP_REL_AUDIT_PK := G_APPR_GRP_SUPP_REL_AUDIT_SEQ.NEXTVAL; END;';
		EXCEPTION
		  WHEN object_exists THEN NULL;
		  WHEN editionable_error THEN NULL;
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
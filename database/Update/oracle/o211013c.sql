/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 10/13/2021
   versions: 10.0.0.16
      issue: TWJ-5830
       desc: New CM Processing Relation Table CM_ENG_CHNG_REQ_REL_HIST
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o211013c';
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

		BEGIN
		Execute Immediate
			'CREATE TABLE CM_ENG_CHNG_REQ_REL_HIST (
            CMSN NUMBER(10,0) NOT NULL,
			PART_NUMBER VARCHAR2(50) NULL,
			OLD_REV VARCHAR2(20) NULL,
			NEW_REV VARCHAR2(20) NULL,
			DM_NUM NUMBER(10,0) NULL,
            DOC_REV VARCHAR2(5) NULL,
            DM_TYPE_CODE VARCHAR2(30) NULL,
            DM_CATEGORY_CODE VARCHAR2(30) NULL,
			CATEGORY VARCHAR2(30) NULL,
			CHANGE_CLASSIFICATION VARCHAR2(20) NULL,
			CHANGE_DISPOSITION VARCHAR2(20) NULL,
			CHANGE_EFFECTIVITY VARCHAR2(100) NULL,
			NC_NUM VARCHAR2(10) NULL,
			CH_NUM VARCHAR2(10) NULL,
			CA_NUM VARCHAR2(10) NULL,
			CM_NUM VARCHAR2(12) NULL,
			BUSINESS_UNIT VARCHAR2(3) NOT NULL,
			WHO_MODIFIED VARCHAR2(8) NULL,
			DATE_MODIFIED DATE NULL,
            REVISION NUMBER(10,0) NOT NULL,
			CM_ENG_CHNG_REQ_REL_PK NUMBER(10,0) NOT NULL,
			CM_ENG_CHNG_REQ_REL_HIST_PK NUMBER(10,0) NOT NULL,
			CONSTRAINT CM_ENG_CHNG_REQ_REL_HIST_PK PRIMARY KEY (CM_ENG_CHNG_REQ_REL_HIST_PK)
		)';
		EXCEPTION
		WHEN object_exists THEN
			NULL;
		END;

		BEGIN
		Execute Immediate 'CREATE SEQUENCE  "CM_ENG_CHNG_REQ_REL_HIST_SEQ"  MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
		EXCEPTION
		WHEN object_exists THEN
			NULL;
		END;

		BEGIN
		Execute Immediate
			'CREATE OR REPLACE TRIGGER CM_ENG_CHNG_REQ_REL_HIST_TRG
				BEFORE INSERT ON CM_ENG_CHNG_REQ_REL_HIST
				FOR EACH ROW
				WHEN ((NEW.CM_ENG_CHNG_REQ_REL_HIST_PK IS NULL) OR (NEW.CM_ENG_CHNG_REQ_REL_HIST_PK < 1)) BEGIN
				:NEW.CM_ENG_CHNG_REQ_REL_HIST_PK := CM_ENG_CHNG_REQ_REL_HIST_SEQ.NEXTVAL;
				END;';
		EXCEPTION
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
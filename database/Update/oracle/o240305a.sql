/*
   Quality Database Modification SQL Script
   Copyright (C) Deltek 1989-2024
   mods by: mwi
   date: 03/05/2024
   versions: 10.0.0.18
   issue: 2085545
   desc:  Create NC_POPUP table if it does not exist
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
  trigger_does_not_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(trigger_does_not_exist, -4080);
BEGIN
  filename := 'o240305a';
  res := update_begin_step(filename, '10.0.0.18');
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
		'CREATE TABLE NC_POPUP (
		  NC_POPUP_PK NUMBER(10, 0) NOT NULL,
		  NCSN NUMBER(10, 0) NOT NULL,
	      NC_LETTER VARCHAR2(2) NOT NULL,
	      PHASE_NMBR VARCHAR2(7),
	      MFG_OPER VARCHAR2(5),
	      INSP_OPER VARCHAR2(5),
	      HISTORY VARCHAR2(5),
	      R_FACTOR VARCHAR2(3),
	      B_P_NMBR VARCHAR2(20),
	      B_P_REV VARCHAR2(3),
	      BP_SHT_NMBR VARCHAR2(3),
	      B_P_ZONE VARCHAR2(5),
	      STA VARCHAR2(10),
	      W_L VARCHAR2(10),
	      B_L VARCHAR2(8),
	      CHD VARCHAR2(8),
	      SURF VARCHAR2(5),
	      INSP_COMP VARCHAR2(1) NOT NULL,
	      COST_PLUS VARCHAR2(1) NOT NULL,
	      PART_TIME VARCHAR2(10),
	      SERIAL_NMBR VARCHAR2(1) NOT NULL,
	      UNIT_NMBR VARCHAR2(1) NOT NULL,
	      R_STATUS VARCHAR2(1) NOT NULL,
	      EXPIRE VARCHAR2(1),
	      REF_DOC VARCHAR2(12),
	      CUSTOM1 VARCHAR2(20),
	      CUSTOM2 VARCHAR2(20),
	      CUSTOM3 NUMBER(10, 0),
	      WORK_CENTER VARCHAR2(30),
	      MFG_OPER_DATE DATE,
	      NC_LETTER_ORD NUMBER(10, 0),
	      BUSINESS_UNIT VARCHAR2(3) NOT NULL,
	      CONSTRAINT NC_POPUP_PK PRIMARY KEY (NC_POPUP_PK) 
	    )';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
			execute immediate 
      		'CREATE INDEX NC_POPUP001 ON NC_POPUP (NCSN, NC_LETTER, BUSINESS_UNIT)';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
        BEGIN
		  execute immediate 
          'CREATE SEQUENCE NC_POPUP_SEQ  MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
		EXCEPTION
		  WHEN object_exists THEN
			NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'DROP TRIGGER NC_POPUP_TRG';
			EXCEPTION WHEN trigger_does_not_exist THEN NULL;
		END;
		BEGIN
		  execute immediate 
          'CREATE OR REPLACE TRIGGER NC_POPUP_TRG BEFORE INSERT ON NC_POPUP FOR EACH ROW WHEN ((NEW.NC_POPUP_PK IS NULL) OR (NEW.NC_POPUP_PK < 1)) BEGIN :NEW.NC_POPUP_PK := NC_POPUP_SEQ.NEXTVAL; END;';
		EXCEPTION
		  WHEN editionable_error THEN NULL;
		  WHEN object_exists THEN NULL;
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
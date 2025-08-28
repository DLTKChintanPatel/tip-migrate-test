/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2025
   mods by: Enosis
   date: 08/28/2025
   versions: 10.19.6
   issue: 2467437
   desc: Create NC_GENERIC_POP4 table and insert NC GENERIC POPUP (4) data in G_DLL_FORMS table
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
  filename := 'o250828a';
  res := update_begin_step(filename, '10.19.6');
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

    -- NC_GENERIC_POP4 Table Creation
    BEGIN
		EXECUTE IMMEDIATE 'CREATE TABLE NC_GENERIC_POP4 (
        NCSN 			        NUMBER(10,0),
        NC_LETTER 		    VARCHAR2(2),
        WRNTY_DSCRPNCY 	  VARCHAR2(1),
        DR_NUMBER 		    VARCHAR2(20),
        SERVICE_LIFE_DAYS NUMBER(10,0),
        JPO_POC 		      VARCHAR2(30),
        PKUP_CONTACT_NAME VARCHAR2(25),
        PKUP_PHONE 		    VARCHAR2(25),
        PKUP_ADDRESS1 	  VARCHAR2(25),
        PKUP_ADDRESS2 	  VARCHAR2(25),
        PKUP_ADDRESS3 	  VARCHAR2(25),
        PKUP_CITY 		    VARCHAR2(25),
        PKUP_STATE 		    VARCHAR2(2),
        PKUP_COUNTRY 	    VARCHAR2(30),
        PKUP_POSTALCODE   VARCHAR2(10),
        SHIP_CONTACT_NAME VARCHAR2(25),
        SHIP_PHONE 		    VARCHAR2(25),
        SHIP_ADDRESS1 	  VARCHAR2(25),
        SHIP_ADDRESS2 	  VARCHAR2(25),
        SHIP_ADDRESS3 	  VARCHAR2(25),
        SHIP_CITY 		    VARCHAR2(25),
        SHIP_STATE 		    VARCHAR2(2),
        SHIP_COUNTRY 	    VARCHAR2(30),
        SHIP_POSTALCODE   VARCHAR2(10),
        NC_LETTER_ORD 	  NUMBER(10,0),
        BUSINESS_UNIT 	  VARCHAR2(3) NOT NULL,
        NC_GENERIC_POP4_PK NUMBER(10,0) NOT NULL,
        CONSTRAINT NC_GENERIC_POP4_PK PRIMARY KEY (NC_GENERIC_POP4_PK)
      	)';
		EXCEPTION
			WHEN object_exists THEN NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'CREATE UNIQUE INDEX NCGENERICPOP4001 
        ON NC_GENERIC_POP4 (NCSN, NC_LETTER, BUSINESS_UNIT)';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'CREATE SEQUENCE NC_GENERIC_POP4_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 INCREMENT BY 1 START WITH 1 CACHE 20';
			EXCEPTION
				WHEN object_exists THEN NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'DROP TRIGGER NC_GENERIC_POP4_TRG';
			EXCEPTION 
				WHEN trigger_does_not_exist THEN NULL;
		END;
		
		BEGIN
			EXECUTE IMMEDIATE 'CREATE OR REPLACE TRIGGER NC_GENERIC_POP4_TRG
        BEFORE INSERT ON NC_GENERIC_POP4
        FOR EACH ROW
        WHEN ((NEW.NC_GENERIC_POP4_PK IS NULL) OR (NEW.NC_GENERIC_POP4_PK < 1)) 
        BEGIN
          :NEW.NC_GENERIC_POP4_PK := NC_GENERIC_POP4_SEQ.NEXTVAL;
        END;';
			EXCEPTION
				WHEN object_exists THEN NULL;
				WHEN editionable_error THEN NULL;
		END;

    -- Insert G_DLL_FORMS data for NC_GENERIC_POP4
		BEGIN
			EXECUTE IMMEDIATE 
			'INSERT INTO G_DLL_FORMS (DLL_FORM_SN, DLL_TYPE, DLL_NAME, MODULE, FORM_TYPE, FORM_ID, 
			FORM_DESC, R_STATUS, WHO_MODIFIED, DATE_MODIFIED, APPLIES_TO_IDN, APPLIES_TO_DIS, 
			APPLIES_TO_WCA, APPLIES_TO_WPD, APPLIES_TO_WD, APPLIES_TO_WCL, APPLIES_TO_PUR, APPLIES_TO_FLW,
			BUSINESS_UNIT, APPLIES_TO_EVAL, APPLIES_TO_COMP, ALLOW_NESTED_CODES) 
			SELECT ''44'' AS DLL_FORM_SN, ''Q'' AS DLL_TYPE, ''ncpopup.dll'' AS DLL_NAME, ''NC'' AS MODULE,
			''WPD'' AS FORM_TYPE, ''30'' AS FORM_ID, 
			''NC Generic Popup(4)'' AS FORM_DESC, ''A'' AS R_STATUS, 
			''system'' AS WHO_MODIFIED, SYSDATE AS DATE_MODIFIED, 
			''F'' AS APPLIES_TO_IDN, ''F'' AS APPLIES_TO_DIS, ''T'' AS APPLIES_TO_WCA, 
			''T'' AS APPLIES_TO_WPD, ''T'' AS APPLIES_TO_WD, ''T'' AS APPLIES_TO_WCL, 
			''F'' AS APPLIES_TO_PUR, ''F'' AS APPLIES_TO_FLW, BU.BUSINESS_UNIT, 
			''F'' AS APPLIES_TO_EVAL, ''F'' AS APPLIES_TO_COMP, 
			''F'' AS ALLOW_NESTED_CODES 
			FROM G_BUSINESS_UNIT BU 
			WHERE BU.R_STATUS = ''A''
			AND NOT EXISTS (SELECT 1 FROM G_DLL_FORMS GD WHERE GD.DLL_FORM_SN = 44 AND GD.BUSINESS_UNIT = BU.BUSINESS_UNIT)';
			EXCEPTION
				WHEN OTHERS THEN NULL;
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
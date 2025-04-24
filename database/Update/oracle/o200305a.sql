/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/05/2020
   versions: 10.0.0.11
      issue: TQ-1635
       desc: Create STG_SPECIFIC_CRITERIA table
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_exists exception;
  pragma exception_init(already_exists, -955);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o200305a';
  res := update_begin_step(filename, '10.0.0.11');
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
	  Begin
		execute immediate
		'CREATE TABLE STG_SPECIFIC_CRITERIA (
			STG_SPECIFIC_CRITERIA_ID number(10,0) NOT NULL,
			BUSINESS_UNIT varchar2(3 char) NOT NULL,
			CRIT_CODE varchar2(20 char) NOT NULL,
			TRANS_TYPE varchar2(1 char) NOT NULL,
			R_STATUS varchar2(1 char) DEFAULT ''A'' NOT NULL,
			APPLIES_TO_RI varchar2(1 char) DEFAULT ''F'' NOT NULL,
			APPLIES_TO_IP varchar2(1 char) DEFAULT ''F'' NOT NULL,
			ACCOUNTABILITY varchar2(1 char) DEFAULT ''C'' NOT NULL,
			ALLOW_ATTRIBUTE_SPECS varchar2(1 char) DEFAULT ''F'' NOT NULL,
			APPLIES_TO_CERTIFY varchar2(1 char) DEFAULT ''F'' NOT NULL,
			AQL number(8,4),
			BILATERAL_TOLERANCE number(13,6),
			CLASSIFICATION varchar2(8 char),
			COMPONENT_PART_NUMBER varchar2(50 char),
			CRIT_DESC varchar2(30 char),
			DATE_EXPIRES date,
			DEFECT_LOCATION varchar2(25 char),
			DISPLAY_ORDER number(10,0),
			ENGINEERING varchar2(1 char) DEFAULT ''F'' NOT NULL,
			FIRSTARTICLE varchar2(1 char) DEFAULT ''F'' NOT NULL,
			FORCE_COMP_REPLACEMENT_COUNT number(10,0),
			FREQUENCY number(10,0),
			FREQUENCY_TYPE varchar2(1 char),
			INSPECTION_LEVEL varchar2(20 char),
			INSTRUCTION_TEXT CLOB,
			LOT_BY_LOT varchar2(1 char) DEFAULT ''T'' NOT NULL,
			MANUFACTURER varchar2(25 char),
			MEASUREMENT_REQ varchar2(1 char) DEFAULT ''F'' NOT NULL,
			MEASUREMENT_TYPE varchar2(1 char) DEFAULT ''A'' NOT NULL,
			MINIMUM_NUMBER_TOOLS_REQUIRED number(10,0),
			NEGATIVE_TOLERANCE number(13,6),
			NUMBER_ROWS_PER_PIECE number(10,0),
			OPERATION_CODE varchar2(15 char),
			PART_NUMBER varchar2(50 char),
			PART_REVISION varchar2(10 char),
			PERCENT_QTY number(10,0) DEFAULT 100,
			PERIOD_TYPE varchar2(1 char) DEFAULT ''N'' NOT NULL,
			PERIODIC_INSP varchar2(1 char) DEFAULT ''F'' NOT NULL,
			PLAN_CODE varchar2(20 char) DEFAULT ''%'',
			PO_LINE number(10,0),
			PO_NUMBER varchar2(20 char),
			POSITIVE_TOLERANCE number(13,6),
			PRELOAD_QTY_TYPE varchar2(1 char),
			PROCESS_CODE varchar2(20 char),
			QUANTITY number(14,4),
			QUANTITY_TYPE varchar2(1 char),
			REFERENCE_LOCATION varchar2(20 char),
			REWORK varchar2(1 char) DEFAULT ''F'' NOT NULL,
			SKILL_LEVEL varchar2(10 char),
			SOURCE_INSP varchar2(1 char) DEFAULT ''F'' NOT NULL,
			SPEC_MAX number(13,6),
			SPEC_MIN number(13,6),
			SUPPLIER varchar2(30 char),
			TARGET number(13,6),
			TOLERANCE_TYPE varchar2(1 char) DEFAULT ''D'' NOT NULL,
			TOOL_NUMBERS_REQUIRED varchar2(1 char) DEFAULT ''F'' NOT NULL,
			PRVNT_IF_PRIOR_CRIT_INCMP varchar2(1 char) DEFAULT ''F'' NOT NULL,
			REQUIRE_REVISION varchar2(1 char) DEFAULT ''F'' NOT NULL,
			UNITS2 varchar2(4 char),
			STEP_ORDER number(10,0),
			SITE_CODE varchar2(15 char),
			ERROR_CODE number(1,0),
			ERROR_MSG CLOB,
			MIN_DECIMAL_PRECISION number(1,0),
			HOST_LAST_MODIFIED_DATE date,
			HOST_LAST_IMPORT_DATE date default sysdate not null,
			HOST_MRP_TYPE varchar2(20 char) default ''TIPQA'' not null,
			HOST_ORGANIZATION varchar2(10 char)
		)';
	
	  
	  execute immediate 
	    'ALTER TABLE STG_SPECIFIC_CRITERIA ADD CONSTRAINT STG_SPECIFIC_CRITERIA_PK PRIMARY KEY (STG_SPECIFIC_CRITERIA_ID)';
	  
	  
	  execute immediate
		'CREATE SEQUENCE STG_SPECIFIC_CRITERIA_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';

     BEGIN
			execute immediate
			'CREATE OR REPLACE TRIGGER STG_SPECIFIC_CRITERIA_TRG BEFORE INSERT ON STG_SPECIFIC_CRITERIA FOR EACH ROW WHEN ((NEW.STG_SPECIFIC_CRITERIA_ID IS NULL) OR (NEW.STG_SPECIFIC_CRITERIA_ID < 1)) BEGIN :NEW.STG_SPECIFIC_CRITERIA_ID := STG_SPECIFIC_CRITERIA_SEQ.NEXTVAL; END;';
			EXCEPTION
			 WHEN editionable_error THEN NULL;
	  END;
	  EXCEPTION
	    WHEN already_exists THEN
		  NULL; 
	  end;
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
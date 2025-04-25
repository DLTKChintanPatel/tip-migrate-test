/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 03/05/2020
   versions: 10.0.0.11
      issue: TQ-1634
       desc: Create STG_SN_CONFIG table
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
  filename := 'o200305b';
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
		'CREATE TABLE STG_SN_CONFIG (
			STG_SN_CONFIG_ID number(10,0) NOT NULL,
			BUSINESS_UNIT varchar2(3 char) NOT NULL,
			ECP_NUMBER varchar2(30 char),
			ERROR_CODE number(1,0),
			ERROR_MSG clob,
			BUILD_COMMENT varchar2(40 char),
			LL_COMPONENT_BOM_CONFIG_ID varchar2(20 char),
			LL_COMPONENT_FIND_NUMBER varchar2(4 char),
			COMPONENT_ID number(10,0) NOT NULL,
			LL_COMPONENT_LN_NUMBER number(10,0),
			LL_COMPONENT_RELEASE varchar2(1 char) NOT NULL,
			LL_COMPONENT_RELEASE_DATE date,
			COMPONENT_REV number(10,0) NOT NULL,
			LL_COMPONENT_TYPE varchar2(1 char),
			LL_CUST_CODE varchar2(10 char),
			LL_CUST_MTSN number(10,0),
			LL_CUSTOMER_REPORTABLE varchar2(1 char) NOT NULL,
			DATE_CODE varchar2(20 char),
			LL_DRAWING_NUMBER varchar2(30 char),
			LL_DRAWING_REV varchar2(10 char),
			LL_EFFECT_END_DATE date,
			LL_EFFECT_START_DATE date,
			HEAT_CODE varchar2(20 char),
			ITEM_TYPE varchar2(1 char) NOT NULL,
			LIFE_CYCLE_DURATION number(10,0),
			LL_LINE_REPLACEABLE_UNIT varchar2(1 char) NOT NULL,
			LOT_CODE varchar2(50 char),
			LL_MAKE_BUY varchar2(1 char),
			LL_ORDER number(10,0) NOT NULL,
			PHANTOM_NEXT_ASSEMBLY varchar2(50 char),
			LL_PART_NUMBER varchar2(50 char),
			LL_QTY_TYPE varchar2(1 char),
			LL_QUANTITY number(14,4),
			RECEIVER_NUMBER varchar2(50 char),
			LL_REF_DESIGNATOR varchar2(255 char),
			LL_REV varchar2(10 char),
			LL_SERIAL_NUMBER varchar2(40 char),
			SOFTWARE_CSC_NAME varchar2(20 char),
			SOFTWARE_REQUIRED varchar2(1 char) NOT NULL,
			SOFTWARE_TYPE varchar2(1 char) NOT NULL,
			SOFTWARE_VERSION varchar2(20 char),
			TIME_CONTROLLED_ITEM varchar2(1 char) NOT NULL,
			TRACE_CODE varchar2(60 char),
			LL_WORK_ORDER varchar2(50 char),
			UL_OPERATION varchar2(15 char),
			PROGRAM_CODE varchar2(10 char),
			R_STATUS varchar2(1 char) DEFAULT ''A'' NOT NULL,
			TRACE_BY_HEAT_CODE varchar2(1 char) DEFAULT ''F'' NOT NULL,
			TRACE_BY_DATE_CODE varchar2(1 char) DEFAULT ''F'' NOT NULL,
			TRACE_BY_LOT_CODE varchar2(1 char) DEFAULT ''F'' NOT NULL,
			TRACE_BY_TRACE_CODE varchar2(1 char) DEFAULT ''F'' NOT NULL,
			TRACE_BY_RECEIVER_NUMBER varchar2(1 char) DEFAULT ''F'' NOT NULL,
			TRACE_BY_SERIAL_NUMBER varchar2(1 char) DEFAULT ''F'' NOT NULL,
			TRACE_BY_SHELF_LIFE varchar2(1 char) DEFAULT ''F'' NOT NULL,
			TRACE_BY_UID varchar2(1 char) DEFAULT ''F'' NOT NULL,
			TRACE_BY_WORK_ORDER varchar2(1 char) DEFAULT ''F'' NOT NULL,
			TRANS_TYPE varchar2(1 char) NOT NULL,
			CONFIG_EFF_DATE date,
			UL_CONFIG_MTSN number(10,0),
			UL_CUSTOMER_REPORTABLE varchar2(1 char) NOT NULL,
			UL_DATE_CODE varchar2(20 char),
			UL_DRAWING_NUMBER varchar2(30 char),
			UL_DRAWING_REV varchar2(10 char),
			UL_HEAT_CODE varchar2(20 char),
			UL_LINE_REPLACEABLE_UNIT varchar2(1 char) NOT NULL,
			UL_LOT_CODE varchar2(50 char),
			UL_PART_NUMBER varchar2(50 char) NOT NULL,
			UL_QUANTITY number(14,4),
			UL_RECEIVER_NUMBER varchar2(50 char),
			UL_REV number(10,4) NOT NULL,
			UL_SERIAL_NUMBER varchar2(40 char),
			UL_SYSTEM_REVISION varchar2(2 char),
			UL_SYSTEM_VERSION varchar2(10 char),
			UL_TRACE_CODE varchar2(60 char),
			UL_WORK_ORDER varchar2(50 char) NOT NULL,
			HOST_LAST_MODIFIED_DATE date,
			HOST_LAST_IMPORT_DATE date DEFAULT sysdate NOT NULL,
			HOST_MRP_TYPE varchar2(20 char) DEFAULT ''TIPQA'' NOT NULL,
			HOST_ORGANIZATION varchar2(10 char),
			CONSTRAINT STG_SN_CONFIG_PK PRIMARY KEY (STG_SN_CONFIG_ID)
		)';

		execute immediate
		'CREATE SEQUENCE STG_SN_CONFIG_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';

       BEGIN
			execute immediate
			'CREATE OR REPLACE TRIGGER STG_SN_CONFIG_TRG BEFORE INSERT ON STG_SN_CONFIG FOR EACH ROW WHEN ((NEW.STG_SN_CONFIG_ID IS NULL) OR (NEW.STG_SN_CONFIG_ID < 1)) BEGIN :NEW.STG_SN_CONFIG_ID := STG_SN_CONFIG_SEQ.NEXTVAL; END;';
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
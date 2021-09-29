/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/28/2021
   versions: 10.0.0.16
      issue: TWJ-5955
       desc: Add TABLE STG_SN_TRANS_TMP 
*/

DECLARE 
  filename VARCHAR(10);
  res NUMBER;

BEGIN
  filename := 'm210928a';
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
    --      Put all SQL statements here
    -- ----------------------------------------------------------------------
    Execute Immediate 
    'CREATE TABLE STG_SN_TRANS_TMP (
      SN_TRANS_TMP_ID NUMERIC(10,0) NOT NULL,
      SERIALNUM VARCHAR2(40), 
      PART_NUMBER VARCHAR2(50) NOT NULL ENABLE, 
      WORK_ORDER VARCHAR2(50), 
      OPERATION VARCHAR2(15) NOT NULL ENABLE, 
      OPDATETIME DATE, 
      OPERATOR VARCHAR2(8), 
      DEFECTNUM VARCHAR2(8), 
      COMPONENT VARCHAR2(50), 
      DESIGNATE VARCHAR2(255), 
      COMPVEND VARCHAR2(30), 
      TRANS_TMP_MTSN NUMBER(10,0), 
      OPERRESP VARCHAR2(8), 
      QUE_TIME_HRS NUMBER(10,4), 
      RETEST_INSP VARCHAR2(1), 
      DEFECT_QTY NUMBER(10,0), 
      NCSN NUMBER(10,0), 
      CHAMBER NUMBER(2,0), 
      TEST_SET VARCHAR2(2), 
      SYSTEM NUMBER(2,0), 
      STATION VARCHAR2(2), 
      CHANNEL NUMBER(2,0), 
      CYCLE VARCHAR2(3), 
      TEMP VARCHAR2(2), 
      VOLTAGE VARCHAR2(1), 
      VIB VARCHAR2(1), 
      NOTES_MTSN NUMBER(10,0), 
      FAILURE_SN NUMBER(10,0), 
      FAILURE_GROUPING NUMBER(10,0), 
      FAILURE_PARENT NUMBER(10,0), 
      ESS_SESSION_SN NUMBER(10,0), 
      ESS_TESTDATE DATE, 
      ESS_SET_NUMBER NUMBER(10,0), 
      ESS_SET_POSITION NUMBER(10,0), 
      ATTACHMENT_GRP NUMBER(10,0) DEFAULT 0 NOT NULL ENABLE, 
      DEFECT_POPUP_SN NUMBER(10,0), 
      TEST_CYCLE VARCHAR2(5), 
      TEST_TIME VARCHAR2(10), 
      ETI VARCHAR2(5), 
      FAIL_DEP_ON_ENV VARCHAR2(1), 
      AMBIENT VARCHAR2(1), 
      BURNIN_TEMP VARCHAR2(1), 
      BURNIN_TEMP_DESC VARCHAR2(5), 
      VIBR_LVL VARCHAR2(1), 
      VIBR_LVL_DESC VARCHAR2(5), 
      OTHER_ENV VARCHAR2(20), 
      BIT VARCHAR2(1), 
      FUNCTIONAL VARCHAR2(1), 
      ATP VARCHAR2(1), 
      ATE VARCHAR2(1), 
      VISUAL VARCHAR2(1), 
      PHOTOMETRICS VARCHAR2(1), 
      OTHER_DETECT VARCHAR2(1), 
      OTHER_DETECT_DESC VARCHAR2(10), 
      BUSINESS_UNIT VARCHAR2(3) NOT NULL ENABLE, 
      PART_REV VARCHAR2(20), 
      PREV_WORK_ORDER VARCHAR2(50), 
      NCNUMBER VARCHAR2(10), 
      NC_LETTER VARCHAR2(2), 
      LINE_QTY NUMBER(10,0), 
      WORK_CENTER VARCHAR2(30), 
      DATE_CODE VARCHAR2(20), 
      ACCEPTED VARCHAR2(1), 
      DATE_CODE_QUANTITY NUMBER(10,0), 
      LOT_CODE VARCHAR2(50), 
      SN_POPUP_TYPE VARCHAR2(30), 
      FIELD1 NUMBER(10,6), 
      FIELD2 NUMBER(10,6), 
      FIELD3 NUMBER(10,6), 
      FIELD4 NUMBER(10,6), 
      FIELD5 NUMBER(10,6), 
      FIELD6 NUMBER(10,6), 
      FIELD7 NUMBER(10,6), 
      FIELD8 NUMBER(10,6), 
      FIELD9 NUMBER(10,6), 
      FIELD10 NUMBER(10,6), 
      FIELD11 VARCHAR2(40), 
      FIELD12 VARCHAR2(40), 
      FIELD13 VARCHAR2(40), 
      FIELD14 VARCHAR2(40), 
      FIELD15 VARCHAR2(40), 
      FIELD16 VARCHAR2(40), 
      FIELD17 VARCHAR2(40), 
      FIELD18 VARCHAR2(40), 
      FIELD19 VARCHAR2(40), 
      FIELD20 VARCHAR2(40), 
      CUSTOM_POP_REVISION NUMBER(10,0), 
      STORED_UID VARCHAR2(90), 
      RAW_UID VARCHAR2(90), 
      CONCATENATED_UID VARCHAR2(90), 
      LABEL_PRINTED VARCHAR2(1), 
      STEP_ORDER NUMBER(10,0), 
      HEAT_CODE VARCHAR2(20), 
      TRANSACTION_TYPE VARCHAR2(10), 
      SITE_CODE VARCHAR2(15), 
      USAGE_SN NUMBER(10,0), 
      CUST_SERIAL_NUMBER VARCHAR2(40), 
      CONTRACT VARCHAR2(130), 
      CONTRACT_LINE NUMBER(10,0), 
      ASSET_ID VARCHAR2(10), 
      CUSTOMER_NUMBER VARCHAR2(30), 
      LOCATE_CODE VARCHAR2(60), 
      FROM_HOST VARCHAR2(1) DEFAULT ''T'' NOT NULL ENABLE, 
      HOST_MRP_TYPE VARCHAR2(12), 
      HOST_ORGANIZATION VARCHAR2(10), 
      HOST_LAST_IMPORT_DATE DATE, 
      TRACE_CODE VARCHAR2(60), 
      PART_MOD_SN NUMBER(10,0), 
      COMPONENT_SN VARCHAR2(40), 
      R_STATUS VARCHAR2(1) DEFAULT ''A'' NOT NULL ENABLE, 
      NEXT_OPERATION_STEP_ORDER NUMBER(10,0), 
      FACTORY_CODE VARCHAR2(10), 
      STEP_ORDER_SUB NUMBER(10,0), 
      PROJECT VARCHAR2(50), 
      CREATE_CONFIGURATION VARCHAR2(1), 
      OPCODE_REVISION NUMBER(10,0)
    )'; 

    Execute Immediate
      'CREATE SEQUENCE STG_SN_TRANS_TMP_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
      
    Execute Immediate 
      'Alter TABLE STG_SN_TRANS_TMP Add Constraint STG_SN_TRANS_TMP_PK Primary Key (SN_TRANS_TMP_ID)';
    
    Execute Immediate 
      'CREATE UNIQUE INDEX STG_SN_TRANS_TMP001 on STG_SN_TRANS_TMP (SERIALNUM, PART_NUMBER, BUSINESS_UNIT)';
    
    Execute Immediate 
      'CREATE UNIQUE INDEX STG_SN_TRANS_TMP002 on STG_SN_TRANS_TMP (OPDATETIME)';
    -- ----------------------------------------------------------------------
    -- This EXECUTE MUST be here to prevent this batch from running again
    -- ----------------------------------------------------------------------
    update_end_step(filename);
      COMMIT;
    
    END;
  End If;  
END;
/
Exit;
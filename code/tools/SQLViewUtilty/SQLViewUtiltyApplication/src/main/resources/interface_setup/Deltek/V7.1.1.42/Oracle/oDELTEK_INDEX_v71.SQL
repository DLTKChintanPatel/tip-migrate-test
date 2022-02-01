/*
  TIPQA DELTEK V7.1.1.42 Script
  Define Indexes and triggers used by TIPQA on Deltek/Costpoint
  Copyright (C) TIP Technologies, Inc. 1989-2020

  Generated via SqlViewUtility on 4/28/2020
  Version 7.10.13.153

  Description:
  mwi 10/16/2020: Added Drop Index calls and exception handling on CREATE INDEX calls
  mob 10/28/16: Added EXCEPTION on SELECT INTO on behalf of Badri.
  mob 1/13/2015 #31386: Fixed spelling of COMPANY_ID in trigger TIPQA_RI_SERIAL_LOT_DELETE_TR. Also removed the duplicate scripts for TIPQA_SERIAL_LOT_DELETE_TR and TIPQA_RI_SERIAL_LOT_DELETE.
  mob 9/29/2015 #30754: Split this script for V7.1.  Added CP version 7.1 specific table TIPQA_RI_SERIAL_LOT_DELETE and trigger TIPQA_RI_SERIAL_LOT_DELETE_TR.
  mob 07/15/2015 #30092: Updated trigger TIPQA_SERIAL_LOT_DELETE_tr to use the sysdate instead of old.TIME_STAMP to get the current date/time of SN/Lot deletion in Costpoint.
  bsb 06/12/15 29337 New indexes from frank
  bsb 03/05/15 29781 increased part number+ work order to 50 and serial num to 40 in TIPQA_SERIAL_UNASSIGN table.
  These indexes and triggers are used by the TipQaDeltek interface when passing data to/from the Costpoint system.
  
  qrs 7/30/2013 #26191:Updated to upper case for possible CP7 implementation issues
  lgh - 2/1/2013 - 25450: change datatypes and removed if check to make this Oracle compatible.
  mob 4/9/2012 #23953: Moved the sql to create the table TIPQA_SERIAL_UNASSIGN from view list to this script just before using in the trigger.  Also moved here grant for this table.
  mob 02/14/11 #20856#issue2: Removed table owner prefix from the index name.
  mob 07/26/10 #19719: Added table owner.
  mob 10/16/09 #17005, 16796: Added new Alt Item, PO Line Item, and PO Line Item Clause views.
  mob 06/12/09 #17423: Added new Mfg BOM view.
  
  
  

*/

DECLARE
  object_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
  column_already_indexed EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_already_indexed, -1408);
BEGIN  
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_COMM_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_COMM_001 ON <TIPQAWEBTBL>.COMM (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION	
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_CUST_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_CUST_001 ON <TIPQAWEBTBL>.CUST (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;	
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_CUST_ADDR_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_CUST_ADDR_001 ON <TIPQAWEBTBL>.CUST_ADDR (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_GENL_LAB_CAT_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_GENL_LAB_CAT_001 ON <TIPQAWEBTBL>.GENL_LAB_CAT (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_ORG_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_ORG_001 ON <TIPQAWEBTBL>.ORG (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_INVT_ABBRV_CD_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_INVT_ABBRV_CD_001 ON <TIPQAWEBTBL>.INVT_ABBRV_CD (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_PROJ_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_PROJ_001 ON <TIPQAWEBTBL>.PROJ (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_PART_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_PART_001 ON <TIPQAWEBTBL>.PART (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_ITEM_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_ITEM_001 ON <TIPQAWEBTBL>.ITEM (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_ITEM_CST_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_ITEM_CST_001 ON <TIPQAWEBTBL>.ITEM_CST (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_MO_HDR_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_MO_HDR_001 ON <TIPQAWEBTBL>.MO_HDR (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_MO_SERIAL_LOT_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_MO_SERIAL_LOT_001 ON <TIPQAWEBTBL>.MO_SERIAL_LOT (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_PO_HDR_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_PO_HDR_001 ON <TIPQAWEBTBL>.PO_HDR (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_PO_LN_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_PO_LN_001 ON <TIPQAWEBTBL>.PO_LN (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_RECPT_HDR_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_RECPT_HDR_001 ON <TIPQAWEBTBL>.RECPT_HDR (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_RECPT_LN_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_RECPT_LN_001 ON <TIPQAWEBTBL>.RECPT_LN (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_INVT_TRN_LN_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_INVT_TRN_LN_001 ON <TIPQAWEBTBL>.INVT_TRN_LN (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_VEND_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_VEND_001 ON <TIPQAWEBTBL>.VEND (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_VEND_ADDR_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_VEND_ADDR_001 ON <TIPQAWEBTBL>.VEND_ADDR (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_EMPL_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_EMPL_001 ON <TIPQAWEBTBL>.EMPL (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_EMPL_PHONE_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_EMPL_PHONE_001 ON <TIPQAWEBTBL>.EMPL_PHONE (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_EMPL_LAB_INFO_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_EMPL_LAB_INFO_001 ON <TIPQAWEBTBL>.EMPL_LAB_INFO (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_MFG_BOM_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_MFG_BOM_001 ON <TIPQAWEBTBL>.MFG_BOM (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_ALT_PART_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_ALT_PART_001 ON <TIPQAWEBTBL>.ALT_PART (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_PO_HDR_NOTES_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_PO_HDR_NOTES_001 ON <TIPQAWEBTBL>.PO_HDR_NOTES (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_PO_LN_NOTES_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_PO_LN_NOTES_001 ON <TIPQAWEBTBL>.PO_LN_NOTES (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_PO_TEXT_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_PO_TEXT_001 ON <TIPQAWEBTBL>.PO_TEXT (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_PO_LN_TEXT_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_PO_LN_TEXT_001 ON <TIPQAWEBTBL>.PO_LN_TEXT (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_STD_TEXT_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_STD_TEXT_001 ON <TIPQAWEBTBL>.STD_TEXT (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_INVT_TRN_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_INVT_TRN_001 ON <TIPQAWEBTBL>.INVT_TRN (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_ASL_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_ASL_001 ON <TIPQAWEBTBL>.ITEM_VEND (TIME_STAMP) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_MO_RQMT_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_MO_RQMT_001 ON <TIPQAWEBTBL>.MO_RQMT (MO_ID) TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_INVT_TRN_002';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_INVT_TRN_002 ON <TIPQAWEBTBL>.INVT_TRN (ORD_ID, INVT_TRN_ID, WHSE_ID)  TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_SERIAL_LOT_001';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_SERIAL_LOT_001 ON <TIPQAWEBTBL>.SERIAL_LOT (S_ORD_REF_TYPE_CD,S_INVT_TRN_TYPE, SERIAL_ID,LOT_ID,PART_KEY,ORIG_ORD_LN_KEY,ORIG_WHSE_ID,ORIG_INVT_TRN_ID)  TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_SERIAL_LOT_002';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_SERIAL_LOT_002 ON <TIPQAWEBTBL>.SERIAL_LOT (S_ORD_REF_TYPE_CD,S_INVT_TRN_TYPE, SERIAL_ID,LOT_ID,PART_ID,PART_RVSN_ID,ORIG_ORD_LN_KEY,ORIG_WHSE_ID,ORIG_INVT_TRN_ID)  TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_INVT_TRN_003';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_INVT_TRN_003 ON <TIPQAWEBTBL>.INVT_TRN_LN (INVT_TRN_ID, INVT_TRN_LN_KEY,WHSE_ID)  TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'DROP INDEX <INDEXOWNER>.TIPQA_MFG_BOM_002';
  EXCEPTION
  WHEN object_not_exists THEN
    NULL;
  END;
  BEGIN
    Execute Immediate 'CREATE INDEX <INDEXOWNER>.TIPQA_MFG_BOM_002 ON <TIPQAWEBTBL>.MFG_BOM (ASY_PART_KEY)  TABLESPACE &TMP_INDEX';
  EXCEPTION
  WHEN column_already_indexed THEN
    NULL;
  END;	
END;
/

create or replace procedure TIPQA_CREATE_TBL_IF_NOT_EXIST(
  userTableName varchar2, 
  tableScript varchar2
) AUTHID CURRENT_USER 
as
begin
  declare 
    table_already_exist exception;
    PRAGMA EXCEPTION_INIT (table_already_exist, -00955);
  begin  
    execute immediate 'create table ' || userTableName || ' ' || tableScript;
    exception 
      when table_already_exist then 
        DBMS_OUTPUT.PUT_LINE('Ignoring: table ' || userTableName || ' already exist');
  end;
end;
/
commit;


-- This table is used to store records that were deleted from the Costpoint table, SERIAL_LOT.
-- It is used in conjunction with the trigger TIPQA_SERIAL_LOT_DELETE_tr.
-- This allows TIPQA to synchronize serial number assignments to Work Orders correctly.

call TIPQA_CREATE_TBL_IF_NOT_EXIST('<TIPQAWEBVIEW>.TIPQA_SERIAL_UNASSIGN', 
  '(
    PART_NUMBER VARCHAR2(50),
    SERIALNUM VARCHAR2(40),
    WORK_ORDER VARCHAR2(50),
    TIME_STAMP DATE,
    OPDATETIME DATE,
    HOST_ORGANIZATION VARCHAR2(10)
   )'
);
grant insert on <TIPQAWEBVIEW>.TIPQA_SERIAL_UNASSIGN to <TIPQAWEBTBL>;


CREATE OR REPLACE TRIGGER <TIPQAWEBTBL>.TIPQA_SERIAL_LOT_DELETE_TR
   AFTER DELETE ON <TIPQAWEBTBL>.SERIAL_LOT
   FOR EACH ROW
BEGIN
	INSERT INTO <TIPQAWEBVIEW>.TIPQA_SERIAL_UNASSIGN
               (PART_NUMBER,
                SERIALNUM,
                WORK_ORDER,
                TIME_STAMP,
                OPDATETIME,
                HOST_ORGANIZATION)
        VALUES
                (:old.PART_ID,
                 :old.SERIAL_ID,
                 :old.ORIG_ORD_ID,
                 sysdate,
                 sysdate,
                 :old.COMPANY_ID
                );
END;
/


-- This table is used to store records that were deleted from the Costpoint table INVT_TRN_LN_SR_LT.
-- It is used in conjunction with the trigger TIPQA_RI_SERIAL_LOT_DELETE_TR.
-- This allows TIPQA to synchronize Lot Number/Serial Number to Receivers correctly.

call TIPQA_CREATE_TBL_IF_NOT_EXIST('<TIPQAWEBVIEW>.TIPQA_RI_SERIAL_LOT_DELETE', 
  '(
    WHSE VARCHAR2(8),
    TRNID VARCHAR2(10),
    TRNLNKEY NUMBER(10,0),
    POLNKEY NUMBER(10,0),
    TRN_QTY_UOM NUMBER(10,0),
    SERIAL_ID VARCHAR2(20),
    LOT_ID VARCHAR2(20),
    COMPANY_ID VARCHAR2(10),
    HOST_SERIAL_LOT_SUB_KEY NUMBER(10,0),
    DELETE_DATE DATE,
    SUBLNKEY NUMBER(10,0)
   )'
);
grant insert on <TIPQAWEBVIEW>.TIPQA_RI_SERIAL_LOT_DELETE to <TIPQAWEBTBL>;


CREATE OR REPLACE TRIGGER <TIPQAWEBTBL>.TIPQA_RI_SERIAL_LOT_DELETE_TR 
  AFTER DELETE ON <TIPQAWEBTBL>.INVT_TRN_LN_SR_LT FOR EACH ROW
         DECLARE tmpCOMPANY_ID VARCHAR2(10);
         BEGIN
               SELECT COMPANY_ID INTO tmpCOMPANY_ID FROM <TIPQAWEBTBL>.RECPT_HDR WHERE <TIPQAWEBTBL>.RECPT_HDR.RECPT_ID=:old.INVT_TRN_ID;
                 EXCEPTION
                   WHEN TOO_MANY_ROWS
                     THEN tmpCOMPANY_ID := 'UNKNOWN';
                   WHEN NO_DATA_FOUND
                     THEN tmpCOMPANY_ID := 'UNKNOWN';
                   WHEN OTHERS
                     THEN raise_application_error(-20011,'Unknown Exception in costpoint trigger');

               INSERT INTO <TIPQAWEBVIEW>.TIPQA_RI_SERIAL_LOT_DELETE
                    (
                     WHSE,
                     TRNID,
                     TRNLNKEY,
                     POLNKEY,
                     TRN_QTY_UOM,
                     SERIAL_ID,
                     LOT_ID,
                     COMPANY_ID,
                     HOST_SERIAL_LOT_SUB_KEY,
                     DELETE_DATE,
                     SUBLNKEY
                    )
               VALUES
                    (
                     :old.WHSE_ID,
                     :old.INVT_TRN_ID,
                     :old.INVT_TRN_LN_KEY,
                     :old.PO_LN_KEY,
                     :old.TRN_QTY,
                     :old.SERIAL_ID,
                     :old.LOT_ID,
                     tmpCOMPANY_ID,
                     :old.SUB_KEY,
                     (to_date(sysdate, 'yyyy/mm/dd hh24:mi:ss')),
                     :old.SUB_LN_KEY
                    );
         END;
/

drop procedure TIPQA_CREATE_TBL_IF_NOT_EXIST;

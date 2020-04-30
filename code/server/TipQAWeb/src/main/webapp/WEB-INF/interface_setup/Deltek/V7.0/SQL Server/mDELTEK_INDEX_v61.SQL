/*
  TIPQA DELTEK V7.0 Script
  Define Indexes and triggers used by TIPQA on Deltek/Costpoint
  Copyright (C) TIP Technologies, Inc. 1989-2020

  Generated via SqlViewUtility on 4/28/2020
  Version 7.10.13.153

  Description:
  lgh 2/8/2017 #34259/34297/34243: Wrapped create table statements in EXEC where needed.
  lgh 2/8/2017 #34259/34297/34243: Corrected syntax of index existence checks. Corrected trigger existence check for TIPQA_RI_SERIAL_LOT_DELETE_TR trigger. Corrected table existence check for TIPQA_RI_SERIAL_LOT_DELETE table.
  mob 4/1/2016 #33711: Updated TIPQA_RI_SERIAL_LOT_DELETE trigger without the variables syntax.
  bsb 31905 6/20/16 per frank adding USE [&tdb] at beginnning  to make sure we are going against the correct database "DELTEKCP"
  bsb 11/19/15 31288 missing 'END;' from CREATE TABLE &usr.TIPQA_SERIAL_UNASSIGN
  mob 9/29/2015 #30754: Split the script for different versions.  Added CP version 6.1/7.0 specific table TIPQA_RI_SERIAL_LOT_DELETE and trigger TIPQA_RI_SERIAL_LOT_DELETE_TR.
  bsb 06/12/15 30304 Robert move table + trigger create to beginning and drop indexes and recreate no check to see if exists
  bsb 06/12/15 29337 New indexes from frank
  bsb 03/05/15 29781 increased part number+ work order to 50 and serial num to 40 in TIPQA_SERIAL_UNASSIGN table  + trigger vars.
  These indexes and triggers are used by the TipQaDeltek interface when passing data to/from the Costpoint system.
  
  mob 06/12/09 #17423: Added new Mfg BOM view.
  mob 07/26/10 #19719: Added table owner.
  mob 09/25/18 #35605: Reinstate support for CP7.0x
  mob 02/14/11 #20856#issue2: Removed table owner prefix from the index name.
  lgh 7/21/2011 21725: Added trigger to record serial deletes
  mob 4/9/2012 #23953: Moved the sql to create the table TIPQA_SERIAL_UNASSIGN from view list to this script just before using in the trigger.  Also moved here grant for this table.
  qrs 8/13/2013 #26191 Updating to Upper Case
  bsb 9/06/13 #26576 MSSQL collation requires lower case system tables and uppercase TIP tables and fields

*/

USE []
GO
SET ANSI_NULLS ON
GO
SET QUOTED_IDENTIFIER ON
GO
-- This table is used to store records that were deleted from the Costpoint table, SERIAL_LOT.
-- It is used in conjunction with the trigger TIPQA_SERIAL_LOT_DELETE_tr.
-- This allows TIPQA to synchronize serial number assignments to Work Orders correctly.
if NOT exists (select * from INFORMATION_SCHEMA.TABLES where TABLE_NAME = 'TIPQA_SERIAL_UNASSIGN' and TABLE_SCHEMA = '<TIPQAWEBVIEW>')
begin
  CREATE TABLE <TIPQAWEBVIEW>.TIPQA_SERIAL_UNASSIGN (
    PART_NUMBER varchar(50),
    SERIALNUM varchar(40),
    WORK_ORDER varchar(50),
    TIME_STAMP datetime,
    OPDATETIME datetime,
    HOST_ORGANIZATION varchar(10)
  );
END;

GRANT INSERT ON <TIPQAWEBVIEW>.TIPQA_SERIAL_UNASSIGN TO <TIPQAWEBTBL>;

if exists (select * from sys.triggers where name = 'TIPQA_SERIAL_LOT_DELETE_TR')
DROP TRIGGER <TIPQAWEBTBL>.TIPQA_SERIAL_LOT_DELETE_TR;
GO
EXEC sp_executesql @statement = N'
CREATE TRIGGER <TIPQAWEBTBL>.TIPQA_SERIAL_LOT_DELETE_TR
   ON  <TIPQAWEBTBL>.SERIAL_LOT
   AFTER DELETE
AS 
BEGIN
	-- SET NOCOUNT ON added to prevent extra result sets from
	-- interfering with SELECT statements.
	SET NOCOUNT ON;

	-- Insert statements for trigger here
	DECLARE @tempPART_NUMBER varchar(50);
	DECLARE @tempSERIALNUM varchar(40);
	DECLARE @tempWORK_ORDER varchar(50);
	DECLARE @tempTIME_STAMP datetime;
	DECLARE @tempOPDATETIME datetime;
	DECLARE @tempHOST_ORGANIZATION varchar(10);
	
	SET @tempPART_NUMBER = (select PART_ID from Deleted);
	SET @tempSERIALNUM = (select SERIAL_ID from Deleted);
	SET @tempWORK_ORDER = (select ORIG_ORD_ID from Deleted);
	SET @tempTIME_STAMP = GetDate();
	SET @tempOPDATETIME = GetDate();
	SET @tempHOST_ORGANIZATION = (select COMPANY_ID from Deleted);
	
	INSERT INTO <TIPQAWEBVIEW>.TIPQA_SERIAL_UNASSIGN
               (PART_NUMBER,
                SERIALNUM,
                WORK_ORDER,
                TIME_STAMP,
                OPDATETIME,
                HOST_ORGANIZATION)
        VALUES
                (@tempPART_NUMBER,
                 @tempSERIALNUM,
                 @tempWORK_ORDER,
                 @tempTIME_STAMP,
                 @tempOPDATETIME,
                 @tempHOST_ORGANIZATION
                );

END';


-- This table is used to store records that were deleted from the Costpoint table INVT_TRN_LN_SR_LT.
-- It is used in conjunction with the trigger TIPQA_RI_SERIAL_LOT_DELETE_TR.
-- This allows TIPQA to synchronize Lot Number/Serial Number to Receivers correctly.
DECLARE @RISERIALLOTDELETETABLE VARCHAR(MAX)
SET @RISERIALLOTDELETETABLE = '
   CREATE TABLE <TIPQAWEBVIEW>.TIPQA_RI_SERIAL_LOT_DELETE (
         WHSE VARCHAR(8),
         TRNID VARCHAR(10),
         TRNLNKEY INT,
         POLNKEY INT,
         TRN_QTY_UOM NUMERIC(10,4),
         SERIAL_ID VARCHAR(20),
         LOT_ID VARCHAR(20),
         COMPANY_ID VARCHAR(10),
         HOST_SERIAL_LOT_SUB_KEY NUMERIC(10,0),
         DELETE_DATE DATETIME
   );'
 
DECLARE @RI_SL_GRANTS VARCHAR(1000)
SET @RI_SL_GRANTS = 'GRANT INSERT ON <TIPQAWEBVIEW>.TIPQA_RI_SERIAL_LOT_DELETE TO <TIPQAWEBTBL>;'
   
IF NOT EXISTS (select * from INFORMATION_SCHEMA.TABLES where TABLE_NAME = 'TIPQA_RI_SERIAL_LOT_DELETE' and TABLE_SCHEMA = '<TIPQAWEBVIEW>')
BEGIN
  EXEC (@RISERIALLOTDELETETABLE);
  EXEC (@RI_SL_GRANTS);
END;

if exists (select * from sys.triggers where name = 'TIPQA_RI_SERIAL_LOT_DELETE_TR')
DROP TRIGGER <TIPQAWEBTBL>.TIPQA_RI_SERIAL_LOT_DELETE_TR;
GO
EXEC sp_executesql @statement = N'
CREATE TRIGGER <TIPQAWEBTBL>.TIPQA_RI_SERIAL_LOT_DELETE_TR ON <TIPQAWEBTBL>.INVT_TRN_LN_SR_LT AFTER DELETE AS
BEGIN
  SET NOCOUNT ON;
	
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
    DELETE_DATE
  )
  SELECT
    D.WHSE_ID,
    D.INVT_TRN_ID,
    D.INVT_TRN_LN_KEY,
    D.PO_LN_KEY,
    D.TRN_QTY,
    D.SERIAL_ID,
    D.LOT_ID,
    R.COMPANY_ID,
    D.SUB_KEY,
    GETDATE() 
  FROM DELETED D INNER JOIN DELTEK.RECPT_HDR R ON R.RECPT_ID = D.INVT_TRN_ID;
END';

if exists (select name from sysindexes where OBJECT_NAME(id) = 'COMM' and name = 'TIPQA_COMM_001')
DROP INDEX <TIPQAWEBTBL>.COMM.TIPQA_COMM_001;
  CREATE INDEX TIPQA_COMM_001 ON <TIPQAWEBTBL>.COMM (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'CUST' and name = 'TIPQA_CUST_001')
DROP INDEX <TIPQAWEBTBL>.CUST.TIPQA_CUST_001;
  CREATE INDEX TIPQA_CUST_001 ON <TIPQAWEBTBL>.CUST (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'CUST_ADDR' and name = 'TIPQA_CUST_ADDR_001')
DROP INDEX <TIPQAWEBTBL>.CUST_ADDR.TIPQA_CUST_ADDR_001;
  CREATE INDEX TIPQA_CUST_ADDR_001 ON <TIPQAWEBTBL>.CUST_ADDR (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'GENL_LAB_CAT' and name = 'TIPQA_GENL_LAB_CAT_001')
DROP INDEX <TIPQAWEBTBL>.GENL_LAB_CAT.TIPQA_GENL_LAB_CAT_001;
  CREATE INDEX TIPQA_GENL_LAB_CAT_001 ON <TIPQAWEBTBL>.GENL_LAB_CAT (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'ORG' and name = 'TIPQA_ORG_001')
DROP INDEX <TIPQAWEBTBL>.ORG.TIPQA_ORG_001;
  CREATE INDEX TIPQA_ORG_001 ON <TIPQAWEBTBL>.ORG (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'INVT_ABBRV_CD' and name = 'TIPQA_INVT_ABBRV_CD_001')
DROP INDEX <TIPQAWEBTBL>.INVT_ABBRV_CD.TIPQA_INVT_ABBRV_CD_001;
  CREATE INDEX TIPQA_INVT_ABBRV_CD_001 ON <TIPQAWEBTBL>.INVT_ABBRV_CD (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'PROJ' and name = 'TIPQA_PROJ_001')
DROP INDEX <TIPQAWEBTBL>.PROJ.TIPQA_PROJ_001;
  CREATE INDEX TIPQA_PROJ_001 ON <TIPQAWEBTBL>.PROJ (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'PART' and name = 'TIPQA_PART_001')
DROP INDEX <TIPQAWEBTBL>.PART.TIPQA_PART_001;
  CREATE INDEX TIPQA_PART_001 ON <TIPQAWEBTBL>.PART (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'ITEM' and name = 'TIPQA_ITEM_001')
DROP INDEX <TIPQAWEBTBL>.ITEM.TIPQA_ITEM_001;
  CREATE INDEX TIPQA_ITEM_001 ON <TIPQAWEBTBL>.ITEM (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'ITEM_CST' and name = 'TIPQA_ITEM_CST_001')
DROP INDEX <TIPQAWEBTBL>.ITEM_CST.TIPQA_ITEM_CST_001;
  CREATE INDEX TIPQA_ITEM_CST_001 ON <TIPQAWEBTBL>.ITEM_CST (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'MO_HDR' and name = 'TIPQA_MO_HDR_001')
DROP INDEX <TIPQAWEBTBL>.MO_HDR.TIPQA_MO_HDR_001;
  CREATE INDEX TIPQA_MO_HDR_001 ON <TIPQAWEBTBL>.MO_HDR (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'MO_SERIAL_LOT' and name = 'TIPQA_MO_SERIAL_LOT_001')
DROP INDEX <TIPQAWEBTBL>.MO_SERIAL_LOT.TIPQA_MO_SERIAL_LOT_001;
  CREATE INDEX TIPQA_MO_SERIAL_LOT_001 ON <TIPQAWEBTBL>.MO_SERIAL_LOT (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'PO_HDR' and name = 'TIPQA_PO_HDR_001')
DROP INDEX <TIPQAWEBTBL>.PO_HDR.TIPQA_PO_HDR_001;
  CREATE INDEX TIPQA_PO_HDR_001 ON <TIPQAWEBTBL>.PO_HDR (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'PO_LN' and name = 'TIPQA_PO_LN_001')
DROP INDEX <TIPQAWEBTBL>.PO_LN.TIPQA_PO_LN_001;
  CREATE INDEX TIPQA_PO_LN_001 ON <TIPQAWEBTBL>.PO_LN (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'RECPT_HDR' and name = 'TIPQA_RECPT_HDR_001')
DROP INDEX <TIPQAWEBTBL>.RECPT_HDR.TIPQA_RECPT_HDR_001;
  CREATE INDEX TIPQA_RECPT_HDR_001 ON <TIPQAWEBTBL>.RECPT_HDR (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'RECPT_LN' and name = 'TIPQA_RECPT_LN_001')
DROP INDEX <TIPQAWEBTBL>.RECPT_LN.TIPQA_RECPT_LN_001;
  CREATE INDEX TIPQA_RECPT_LN_001 ON <TIPQAWEBTBL>.RECPT_LN (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'INVT_TRN_LN' and name = 'TIPQA_INVT_TRN_LN_001')
DROP INDEX <TIPQAWEBTBL>.INVT_TRN_LN.TIPQA_INVT_TRN_LN_001;
  CREATE INDEX TIPQA_INVT_TRN_LN_001 ON <TIPQAWEBTBL>.INVT_TRN_LN (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'VEND' and name = 'TIPQA_VEND_001')
DROP INDEX <TIPQAWEBTBL>.VEND.TIPQA_VEND_001;
  CREATE INDEX TIPQA_VEND_001 ON <TIPQAWEBTBL>.VEND (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'VEND_ADDR' and name = 'TIPQA_VEND_ADDR_001')
DROP INDEX <TIPQAWEBTBL>.VEND_ADDR.TIPQA_VEND_ADDR_001;
  CREATE INDEX TIPQA_VEND_ADDR_001 ON <TIPQAWEBTBL>.VEND_ADDR (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'EMPL' and name = 'TIPQA_EMPL_001')
DROP INDEX <TIPQAWEBTBL>.EMPL.TIPQA_EMPL_001;
  CREATE INDEX TIPQA_EMPL_001 ON <TIPQAWEBTBL>.EMPL (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'EMPL_PHONE' and name = 'TIPQA_EMPL_PHONE_001')
DROP INDEX <TIPQAWEBTBL>.EMPL_PHONE.TIPQA_EMPL_PHONE_001;
  CREATE INDEX TIPQA_EMPL_PHONE_001 ON <TIPQAWEBTBL>.EMPL_PHONE (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'EMPL_LAB_INFO' and name = 'TIPQA_EMPL_LAB_INFO_001')
DROP INDEX <TIPQAWEBTBL>.EMPL_LAB_INFO.TIPQA_EMPL_LAB_INFO_001;
  CREATE INDEX TIPQA_EMPL_LAB_INFO_001 ON <TIPQAWEBTBL>.EMPL_LAB_INFO (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'MFG_BOM' and name = 'TIPQA_MFG_BOM_001')
DROP INDEX <TIPQAWEBTBL>.MFG_BOM.TIPQA_MFG_BOM_001;
  CREATE INDEX TIPQA_MFG_BOM_001 ON <TIPQAWEBTBL>.MFG_BOM (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'ALT_PART' and name = 'TIPQA_ALT_PART_001')
DROP INDEX <TIPQAWEBTBL>.ALT_PART.TIPQA_ALT_PART_001;
  CREATE INDEX TIPQA_ALT_PART_001 ON <TIPQAWEBTBL>.ALT_PART (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'PO_HDR_NOTES' and name = 'TIPQA_PO_HDR_NOTES_001')
DROP INDEX <TIPQAWEBTBL>.PO_HDR_NOTES.TIPQA_PO_HDR_NOTES_001;
  CREATE INDEX TIPQA_PO_HDR_NOTES_001 ON <TIPQAWEBTBL>.PO_HDR_NOTES (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'PO_LN_NOTES' and name = 'TIPQA_PO_LN_NOTES_001')
DROP INDEX <TIPQAWEBTBL>.PO_LN_NOTES.TIPQA_PO_LN_NOTES_001;
  CREATE INDEX TIPQA_PO_LN_NOTES_001 ON <TIPQAWEBTBL>.PO_LN_NOTES (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'PO_LN_TEXT' and name = 'TIPQA_PO_LN_TEXT_001')
DROP INDEX <TIPQAWEBTBL>.PO_LN_TEXT.TIPQA_PO_LN_TEXT_001;
  CREATE INDEX TIPQA_PO_LN_TEXT_001 ON <TIPQAWEBTBL>.PO_LN_TEXT (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'PO_TEXT' and name = 'TIPQA_PO_TEXT_001')
DROP INDEX <TIPQAWEBTBL>.PO_TEXT.TIPQA_PO_TEXT_001;
  CREATE INDEX TIPQA_PO_TEXT_001 ON <TIPQAWEBTBL>.PO_TEXT (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'STD_TEXT' and name = 'TIPQA_STD_TEXT_001')
DROP INDEX <TIPQAWEBTBL>.STD_TEXT.TIPQA_STD_TEXT_001;
  CREATE INDEX TIPQA_STD_TEXT_001 ON <TIPQAWEBTBL>.STD_TEXT  (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'INVT_TRN' and name = 'TIPQA_INVT_TRN_001')
DROP INDEX <TIPQAWEBTBL>.INVT_TRN.TIPQA_INVT_TRN_001;
  CREATE INDEX TIPQA_INVT_TRN_001 ON <TIPQAWEBTBL>.INVT_TRN (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'INVT_TRN' and name = 'TIPQA_INVT_TRN_002')
DROP INDEX <TIPQAWEBTBL>.INVT_TRN.TIPQA_INVT_TRN_002;
  CREATE INDEX TIPQA_INVT_TRN_002 ON <TIPQAWEBTBL>.INVT_TRN (ORD_ID) INCLUDE (INVT_TRN_ID, WHSE_ID);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'INVT_TRN_LN' and name = 'TIPQA_INVT_TRN_003')
DROP INDEX <TIPQAWEBTBL>.INVT_TRN_LN.TIPQA_INVT_TRN_003;
  CREATE INDEX TIPQA_INVT_TRN_003 ON <TIPQAWEBTBL>.INVT_TRN_LN (INVT_TRN_ID) INCLUDE (INVT_TRN_LN_KEY,WHSE_ID);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'ITEM_VEND' and name = 'TIPQA_ASL_001')
DROP INDEX <TIPQAWEBTBL>.ITEM_VEND.TIPQA_ASL_001;
  CREATE INDEX TIPQA_ASL_001 ON <TIPQAWEBTBL>.ITEM_VEND (TIME_STAMP);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'MO_RQMT' and name = 'TIPQA_MO_RQMT_001')
DROP INDEX <TIPQAWEBTBL>.MO_RQMT.TIPQA_MO_RQMT_001;
  CREATE INDEX TIPQA_MO_RQMT_001 ON <TIPQAWEBTBL>.MO_RQMT (MO_ID);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'SERIAL_LOT' and name = 'TIPQA_SERIAL_LOT_001')
DROP INDEX <TIPQAWEBTBL>.SERIAL_LOT.TIPQA_SERIAL_LOT_001;
  CREATE INDEX TIPQA_SERIAL_LOT_001 ON <TIPQAWEBTBL>.SERIAL_LOT (S_ORD_REF_TYPE_CD,S_INVT_TRN_TYPE)INCLUDE (SERIAL_ID,LOT_ID,PART_KEY,ORIG_ORD_LN_KEY,ORIG_WHSE_ID,ORIG_INVT_TRN_ID);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'SERIAL_LOT' and name = 'TIPQA_SERIAL_LOT_002')
DROP INDEX <TIPQAWEBTBL>.SERIAL_LOT.TIPQA_SERIAL_LOT_002;
  CREATE INDEX TIPQA_SERIAL_LOT_002 ON <TIPQAWEBTBL>.SERIAL_LOT (S_ORD_REF_TYPE_CD,S_INVT_TRN_TYPE)
INCLUDE (SERIAL_ID,LOT_ID,PART_ID,PART_RVSN_ID,ORIG_ORD_LN_KEY,ORIG_WHSE_ID,ORIG_INVT_TRN_ID);

if exists (select name from sysindexes where OBJECT_NAME(id) = 'MFG_BOM' and name = 'TIPQA_MFG_BOM_002')
DROP INDEX <TIPQAWEBTBL>.MFG_BOM.TIPQA_MFG_BOM_002;
  CREATE INDEX TIPQA_MFG_BOM_002 ON <TIPQAWEBTBL>.MFG_BOM (ASY_PART_KEY);

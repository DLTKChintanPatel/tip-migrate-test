/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/03/2019
   versions: WEB
      issue: 
       desc: Create staging table for Work Order Customer interface
 New Fields: 
*/

CREATE TABLE STG_WORK_ORDER_CUSTOMER (
  WORK_ORDER_CUSTOMER_ID numeric(10,0) identity(1,1) NOT NULL,
  BUSINESS_UNIT nvarchar(3) NOT NULL,
  WORK_ORDER nvarchar(240),
  CUSTOMER_ID nvarchar(30),
  R_STATUS nvarchar(1) DEFAULT 'A' NOT NULL,
  TRANS_TYPE nvarchar(1) DEFAULT 'A' NOT NULL,
  HOST_LAST_MODIFIED_DATE datetime,
  HOST_LAST_IMPORT_DATE datetime default getdate() not null,
  HOST_MRP_TYPE nvarchar(20) default 'TIPQA' not null,
  HOST_ORGANIZATION nvarchar(10),
  ERROR_CODE numeric(1,0),
  ERROR_MSG nvarchar(MAX)
);

ALTER TABLE STG_WORK_ORDER_CUSTOMER ADD CONSTRAINT STG_WORK_ORDER_CUSTOMER_PK PRIMARY KEY (WORK_ORDER_CUSTOMER_ID);

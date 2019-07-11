/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/11/2019
    versions: WEB
      issue: 
       desc: Add staging table for po distribution interface
*/

CREATE TABLE STG_PO_DISTRIBUTIONS(
  PO_DISTRIBUTIONS_ID numeric(10,0) IDENTITY(1,1) NOT NULL,
  BUSINESS_UNIT nvarchar(3) NOT NULL,
  RECEIVER_NUM NVARCHAR(50) NOT NULL,
  PO_DISTRIBUTION_ID numeric(10,0) NOT NULL,
  PROJECT nvarchar(50) NOT NULL,
  PROJECT_ID numeric(10,0),
  TASK_ID numeric(10,0),
  PO_NUMBER nvarchar(20),
  PO_LINE numeric(10,0),
  QUANTITY_ORDERED numeric(14,4) NOT NULL,
  HOST_LAST_IMPORT_DATE datetime,
  HOST_ORGANIZATION nvarchar(10),
  R_STATUS nvarchar(1) NOT NULL,
  TRANS_TYPE nvarchar(1) NOT NULL
);

ALTER TABLE STG_PO_DISTRIBUTIONS ADD CONSTRAINT STG_PO_DISTRIBUTIONS_PK PRIMARY KEY(PO_DISTRIBUTIONS_ID);

Insert Into SQL_UPDATE values ('m190711c', '7.10.10', GETDATE(), GETDATE());

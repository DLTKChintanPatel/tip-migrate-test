/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/07/2019
   versions: WEB
      issue: TQ-175
       desc: New Table SN_CUST_DATA_CALC_HIST
 New Fields: 
*/

CREATE TABLE SN_CUST_DATA_CALC_HIST (
  SN_CUST_DATA_CALC_HIST_PK numeric(10,0) NOT NULL IDENTITY(1,1),
  WHO_MODIFIED nvarchar(8) NOT NULL,
  DATE_MODIFIED datetime NOT NULL,
  REVISION numeric(10,0) NOT NULL,
  OP_CODE_PK numeric(10,0) NOT NULL,
  G_UI_ELEMENTS_FK numeric(10,0) NOT NULL,
  ELEMENT_ID numeric(10,0) NOT NULL,
  BUSINESS_UNIT nvarchar(3) NOT NULL,
  CUSTOM_DATA_CALC nvarchar(max),
  SNSN numeric(10,0) NOT NULL,
  MODULE_NAME nvarchar(10)
);

Alter Table SN_CUST_DATA_CALC_HIST Add Constraint SN_CUST_DATA_CALC_HIST_PK Primary Key (SN_CUST_DATA_CALC_HIST_PK);

Insert Into SQL_UPDATE values ('m190807c', '7.10.10', GETDATE(), GETDATE());

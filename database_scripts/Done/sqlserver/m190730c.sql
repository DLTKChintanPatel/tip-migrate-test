/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 30/07/2019
   versions: WEB
      issue: TQ-174
       desc: Create RI_NUM_CUST_DATA_CALC_HIST table
 New Fields: 	
*/

CREATE TABLE RI_NUM_CUST_DATA_CALC_HIST (
  RI_NUM_CUST_DATA_CALC_HIST_PK numeric(10, 0) IDENTITY(1,1) NOT NULL,
  WHO_MODIFIED nvarchar(8) NOT NULL,
  DATE_MODIFIED datetime NOT NULL,
  REVISION numeric(10, 0) NOT NULL,
  CRIT_FK numeric(10, 0) NOT NULL,
  G_UI_ELEMENTS_FK numeric(10, 0) NOT NULL,
  ELEMENT_ID numeric(10, 0) NOT NULL,
  BUSINESS_UNIT nvarchar(3) NOT NULL,
  CUSTOM_DATA_CALC nvarchar(max),
  RI_NUM_RESULT_FK numeric(10, 0) NOT NULL,
  MODULE_NAME nvarchar(10)
);

Alter Table RI_NUM_CUST_DATA_CALC_HIST Add Constraint RI_NUM_CUST_DATA_CALC_HIST_PK Primary Key (RI_NUM_CUST_DATA_CALC_HIST_PK);

Insert Into SQL_UPDATE values ('m190730c', '7.10.10', GETDATE(), GETDATE());

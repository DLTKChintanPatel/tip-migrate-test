/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/30/2019
   versions: WEB
      issue: TQ-174
       desc: 
 New Fields: 
*/

CREATE TABLE IP_NUM_CUST_DATA_CALC_HIST (
  IP_NUM_CUST_DATA_CALC_HIST_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
  WHO_MODIFIED nvarchar(8) NOT NULL,
  DATE_MODIFIED datetime NOT NULL,
  REVISION numeric(10,0) NOT NULL,
  CRIT_FK numeric(10,0) NOT NULL,
  G_UI_ELEMENTS_FK numeric(10,0) NOT NULL,
  ELEMENT_ID numeric(10,0) NOT NULL,
  BUSINESS_UNIT nvarchar(3) NOT NULL,
  CUSTOM_DATA_CALC nvarchar(max),
  IP_NUM_RESULT_FK numeric(10,0) NOT NULL,
  MODULE_NAME nvarchar(10)
);

Alter Table IP_NUM_CUST_DATA_CALC_HIST Add Constraint IP_NUM_CUST_DATA_CALC_HIST_PK Primary Key (IP_NUM_CUST_DATA_CALC_HIST_PK);

Insert Into SQL_UPDATE values ('m190730a', '7.10.10', GETDATE(), GETDATE());

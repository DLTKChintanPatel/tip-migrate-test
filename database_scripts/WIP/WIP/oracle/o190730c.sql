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

create table RI_NUM_CUST_DATA_CALC_HIST (
    RI_NUM_CUST_DATA_CALC_HIST_PK number(10,0) not null,
    WHO_MODIFIED varchar2(8 char) not null,
    DATE_MODIFIED date not null,
    REVISION number(10,0) not null,
    CRIT_FK number(10,0) not null,
    G_UI_ELEMENTS_FK number(10,0) not null,
    ELEMENT_ID number(10,0) not null,
    BUSINESS_UNIT varchar2(3 char) not null,
    CUSTOM_DATA_CALC CLOB,
    RI_NUM_RESULT_FK number(10,0) not null,
    MODULE_NAME varchar2(10 char) 
  );
  CREATE SEQUENCE RI_NUM_CUST_DATA_CALC_HIST_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20;
  
  Alter Table RI_NUM_CUST_DATA_CALC_HIST Add Constraint RI_NUM_CUST_DATA_CALC_HIST_PK Primary Key (RI_NUM_CUST_DATA_CALC_HIST_PK);
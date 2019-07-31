/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/31/2019
   versions: WEB
      issue: TQ-164
       desc: 
 New Fields: 
*/

CREATE TABLE OPERATION_TIME_LAPSE_DATA(
  OPERATION_TIME_LAPSE_DATA_PK numeric(10,0) IDENTITY(1,1) NOT NULL,
  G_OPERATION_PK numeric(10,0) NOT NULL,
  G_UI_ELEMENT_PK numeric(10,0) NOT NULL,
  DATA_SEGMENT_PK numeric(10,0) NOT NULL,
  OPERATION_CODE_COLLECTION_PK numeric(10,0) NOT NULL,
  OP_CODE_REVISION numeric(10,0) NOT NULL,
  STEP_ORDER numeric(10,0) NOT NULL,
  SUB_STEP_ORDER numeric(10,0) NOT NULL
);

Alter Table OPERATION_TIME_LAPSE_DATA Add Constraint OPERATION_TIME_LAPSE_DATA_PK Primary Key (OPERATION_TIME_LAPSE_DATA_PK);

Insert Into SQL_UPDATE values ('m190731g', '7.10.10', GETDATE(), GETDATE());

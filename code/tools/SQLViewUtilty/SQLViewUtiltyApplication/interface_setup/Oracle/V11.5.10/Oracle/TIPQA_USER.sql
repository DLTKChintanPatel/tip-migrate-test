/*
  TIPQA ORACLE V11.5.10 Script
  SQL used to create user, schema, and view store table
  Copyright (C) TIP Technologies, Inc. 1989-2020

  Generated via SqlViewUtility on 4/28/2020
  Version 7.10.13.153

  Description:
  Core setup on Interface Host systems to allow us to 
    store information about which TIPQA views have been 
    created on the database.
       
  Create Tablespace & Create User are examples only, primaryly 
    to show how we handle the Oracle Mfg interface.
       
  Create Table should be ran once for each system, but not 
    recreated on a regular basis due to the loss of information
    on which views that have previously been created.
  
  mob 12/7/2017 #33478: Rename the script to TIPQA_USER.sql
  mob 06/06/2016 #32794: Enabled editions on exising schemas.
  mob 2/12/2013 #23980: Create CLause Audit table in TIPQA schema in Oracle App Database.
  qrs 7/30/2013 #26191: Updated to upper case for possible CP7 implementation issues.
  bsb 11/11/13 16617 new audit tables for  work order step
  bsb 11/13/13 26803 New audit table indexes include &usr_ variable so that multiple tables can be created with unique index names, slight mod on the field definitions.
  bsb 11/25/13 per RDN create tables &usr.TIPQA_INTERFACE_VIEWS,&usr.TIPQA_CLAUSE_AUDIT,&usr.TIPQA_WO_OPERATIONS_AUDIT moved to 
  oORACLE_INDEX__TABLES_R12 and oORACLE_INDEX__TABLES_V11
  mob 11/9/16 #33163: Splitted the script for R12.2.5 and removed USER ENABLE EDITIONS for V11.5.10 and R12.

*/

CREATE TABLESPACE "TIPQA_DATA" 
    DATAFILE '/u01/oracle/visdata/TIPQA_DATA.dbf' SIZE 30M EXTENT 
    MANAGEMENT LOCAL SEGMENT SPACE MANAGEMENT  AUTO;
    
CREATE USER <TIPQAWEBVIEW>
	IDENTIFIED BY TipqaAdmin1 
	DEFAULT TABLESPACE TIPQA_DATA
	TEMPORARY TABLESPACE TEMP 
	PROFILE DEFAULT 
	ACCOUNT UNLOCK;
GRANT CONNECT TO <TIPQAWEBVIEW>;
GRANT RESOURCE TO <TIPQAWEBVIEW>;
GRANT ALTER SESSION TO <TIPQAWEBVIEW>;
GRANT CREATE SESSION TO <TIPQAWEBVIEW>;
ALTER USER <TIPQAWEBVIEW> DEFAULT ROLE ALL;
ALTER USER <TIPQAWEBVIEW> QUOTA UNLIMITED ON TIPQA_DATA;


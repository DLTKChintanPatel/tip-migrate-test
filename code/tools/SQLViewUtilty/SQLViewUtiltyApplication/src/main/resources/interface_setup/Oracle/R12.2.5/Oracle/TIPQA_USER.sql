/*
  TIPQA ORACLE R12.2.5 Script
  Version 16.02
  Copyright (C) TIP Technologies, Inc. 1989-2022
  
  Description:
	SQL used to create user, schema, and view store table
  
	Core setup on Interface Host systems to allow us to 
    store information about which TIPQA views have been 
    created on the database.
       
	Create Tablespace & Create User are examples only, primaryly 
    to show how we handle the Oracle Mfg interface.
       
	Create Table should be ran once for each system, but not 
    recreated on a regular basis due to the loss of information
    on which views that have previously been created.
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
ALTER USER <TIPQAWEBVIEW> ENABLE EDITIONS;


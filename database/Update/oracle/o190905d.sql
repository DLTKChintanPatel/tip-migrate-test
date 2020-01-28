/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 09/05/2019
   versions: WEB
      issue: 
       desc: Add Personnel Bum interface staging table
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_exists exception;
  pragma exception_init(already_exists, -955);
BEGIN
  filename := 'o190905d';
  res := update_begin_step(filename, '7.10.11');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------
	   Begin
		Execute Immediate
		'CREATE TABLE STG_PERSONNEL_BUM (
	    PERSONNEL_BUM_ID NUMBER(10,0) NOT NULL,
	    BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
	    R_STATUS VARCHAR2(1 char) DEFAULT (''A'') NOT NULL,
	    TRANS_TYPE VARCHAR2(1 char) NOT NULL,
	    TM_SUPERVISOR VARCHAR2(20 char),
	    DEPT_NUM VARCHAR2(20 char),
	    LOCATION_CODE VARCHAR2(20 char),
	    WORK_SHIFT VARCHAR2(20 char),
	    LOGINID VARCHAR2(8 char),
	    AC_SUPERVISOR VARCHAR2(8 char),
	    PERSONNEL_TITLE VARCHAR2(40 char),
	    TM_ALLOW_BU_ACCESS VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    AC_ALLOW_BU_ACCESS VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    INSTRUCTOR VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    SHOW_PART_COST VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    PROJECT_ACCESS VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    PRINT_PART_COST VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    AC_TRACE VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    AM_TRACE VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    CA_TRACE VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    CH_TRACE VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    DM_TRACE VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    GT_TRACE VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    IP_TRACE VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    NC_TRACE VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    PS_TRACE VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    RI_TRACE VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    SN_TRACE VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    SPC_TRACE VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    SR_TRACE VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    TM_TRACE VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    SPR_TRACE VARCHAR2(1 char) DEFAULT ''F'' NOT NULL,
	    ERROR_CODE NUMBER(1,0),
	    ERROR_MSG CLOB,
	    SFE_TRACE VARCHAR2(1 char) DEFAULT (''F'') NOT NULL,
	    PERSONNEL_ID VARCHAR2(20 char)
	  )'; 

	   Execute Immediate
	   'ALTER TABLE STG_PERSONNEL_BUM ADD CONSTRAINT STG_PERSONNEL_BUM_PK PRIMARY KEY (PERSONNEL_BUM_ID)';
	  
	   Execute Immediate 
	   'CREATE SEQUENCE STG_PERSONNEL_BUM_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20'; 

	   Execute Immediate 
	   'CREATE OR REPLACE TRIGGER STG_PERSONNEL_BUM_SEQ_TR BEFORE INSERT ON STG_PERSONNEL_BUM FOR EACH ROW WHEN ((NEW.PERSONNEL_BUM_ID IS NULL) OR (NEW.PERSONNEL_BUM_ID = 0)) BEGIN :NEW.PERSONNEL_BUM_ID := STG_PERSONNEL_BUM_SEQ.NEXTVAL; END;';
	  
		exception
		  WHEN already_exists THEN
			NULL; -- suppresses ORA-00955 exception
		end;
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;
	  
    end;
  End If;	 
END;
/
Exit;
/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 05/16/2019
   versions: WEB
      issue: 
       desc: Create tables to hold additional non-legacy nc type information (validations, locks, requiredness)
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_exists EXCEPTION;
  pragma exception_init(already_exists, -955);
BEGIN
  filename := 'o190516e';
  res := update_begin_step(filename, '7.10.9');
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
	  BEGIN
	   Execute Immediate 
		  'CREATE TABLE NC_TYPE_EXT (
		    NC_TYPE_PK NUMBER(10) NOT NULL,
		    BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
		    TYPE_CODE VARCHAR2(2 CHAR) NOT NULL,
		    LOCK_COMMODITY VARCHAR2(1 CHAR) NOT NULL,
		    COMMODITY_VALIDATE VARCHAR2(1 CHAR) NOT NULL,
		    ENDUSE_PART_MODEL_VALIDATE VARCHAR2(1 CHAR) NOT NULL,
		    LOCK_PART_FAM VARCHAR2(1 CHAR) NOT NULL,
		    PO_VALIDATE VARCHAR2(1 CHAR) NOT NULL,
		    GT_COMM_REF_VALIDATE VARCHAR2(1 CHAR) NOT NULL,
		    LOCK_PROD_GROUP VARCHAR2(1 CHAR) NOT NULL,
		    LOCK_PROD_SUBGROUP VARCHAR2(1 CHAR) NOT NULL,
		    LOCK_NC_RELEASE_NUM VARCHAR2(1 CHAR) NOT NULL,
		    NC_RELEASE_VALIDATE VARCHAR2(1 CHAR) NOT NULL,
		    LOCK_STEP_ORDER VARCHAR2(1 CHAR) NOT NULL,
		    LOCK_SUBSTEP_ORDER VARCHAR2(1 CHAR) NOT NULL,
		    LOCK_NC_END_ITEM_SN VARCHAR2(1 CHAR) NOT NULL,
		    FORCE_DEFECT_LOC VARCHAR2(1 CHAR) NOT NULL
		  )'; 

		  Execute Immediate
		  'Alter table NC_TYPE_EXT ADD CONSTRAINT NC_TYPE_EXT_PRIMARY PRIMARY KEY (NC_TYPE_PK)';
		  exception
		  	WHEN already_exists THEN
					NULL;
		END;
	  
	  BEGIN
	   Execute Immediate 
		  'CREATE TABLE NC_TYPE_EXT_HIST (
		    NC_TYPE_HIST_PK NUMBER(10) NOT NULL,
		    NC_TYPE_PK NUMBER(10) NOT NULL,
		    TYPE_REV NUMBER(10) NOT NULL,
		    BUSINESS_UNIT VARCHAR2(3 CHAR) NOT NULL,
		    TYPE_CODE VARCHAR2(2 CHAR) NOT NULL,
		    LOCK_COMMODITY VARCHAR2(1 CHAR) NOT NULL,
		    COMMODITY_VALIDATE VARCHAR2(1 CHAR) NOT NULL,
		    ENDUSE_PART_MODEL_VALIDATE VARCHAR2(1 CHAR) NOT NULL,
		    LOCK_PART_FAM VARCHAR2(1 CHAR) NOT NULL,
		    PO_VALIDATE VARCHAR2(1 CHAR) NOT NULL,
		    GT_COMM_REF_VALIDATE VARCHAR2(1 CHAR) NOT NULL,
		    LOCK_PROD_GROUP VARCHAR2(1 CHAR) NOT NULL,
		    LOCK_PROD_SUBGROUP VARCHAR2(1 CHAR) NOT NULL,
		    LOCK_NC_RELEASE_NUM VARCHAR2(1 CHAR) NOT NULL,
		    NC_RELEASE_VALIDATE VARCHAR2(1 CHAR) NOT NULL,
		    LOCK_STEP_ORDER VARCHAR2(1 CHAR) NOT NULL,
		    LOCK_SUBSTEP_ORDER VARCHAR2(1 CHAR) NOT NULL,
		    LOCK_NC_END_ITEM_SN VARCHAR2(1 CHAR) NOT NULL,
		    FORCE_DEFECT_LOC VARCHAR2(1 CHAR) NOT NULL
		  )'; 
		  
		  Execute Immediate 
		  'Alter table NC_TYPE_EXT_HIST ADD CONSTRAINT NC_TYPE_EXT_HIST_PRIMARY PRIMARY KEY (NC_TYPE_HIST_PK)';
		  exception
		  	WHEN already_exists THEN
					NULL;
		END;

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
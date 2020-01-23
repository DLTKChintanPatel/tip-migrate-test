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

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  table_not_exists EXCEPTION;
  pragma exception_init(table_not_exists, -00942);
BEGIN
  filename := 'o190730a';
  res := update_begin_step(filename, '7.10.10');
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
	   EXECUTE IMMEDIATE 'SELECT COUNT(*) FROM IP_NUM_CUST_DATA_CALC_HIST';
	   EXCEPTION
		  WHEN table_not_exists THEN 
			Execute Immediate 
			'CREATE TABLE IP_NUM_CUST_DATA_CALC_HIST (
			IP_NUM_CUST_DATA_CALC_HIST_PK NUMBER (10,0) NOT NULL,
			WHO_MODIFIED VARCHAR2(8 char) NOT NULL,
			DATE_MODIFIED date NOT NULL,
			REVISION NUMBER(10,0) NOT NULL,
			CRIT_FK NUMBER(10,0) NOT NULL,
			G_UI_ELEMENTS_FK NUMBER(10,0) NOT NULL,
			ELEMENT_ID NUMBER(10,0) NOT NULL,
			BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
			CUSTOM_DATA_CALC CLOB,
			IP_NUM_RESULT_FK NUMBER(10,0) NOT NULL,
			MODULE_NAME VARCHAR(10 char)
			)'; 

			Execute Immediate
			'Alter Table IP_NUM_CUST_DATA_CALC_HIST Add Constraint IP_NUM_CUST_DATA_CALC_HIST_PK Primary Key (IP_NUM_CUST_DATA_CALC_HIST_PK)';
			
			Execute Immediate
			'CREATE SEQUENCE IP_NUM_CUST_DATA_CALC_HIST_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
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
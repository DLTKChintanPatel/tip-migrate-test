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

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  table_not_exists EXCEPTION;
  pragma exception_init(table_not_exists, -00942);
BEGIN
  filename := 'o190731g';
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
	   EXECUTE IMMEDIATE 'SELECT COUNT(*) FROM OPERATION_TIME_LAPSE_DATA';
	   EXCEPTION
		  WHEN table_not_exists THEN 
			Execute Immediate 
			'CREATE TABLE OPERATION_TIME_LAPSE_DATA(
			OPERATION_TIME_LAPSE_DATA_PK NUMBER(10,0) NOT NULL,
			G_OPERATION_PK NUMBER(10,0) NOT NULL,
			G_UI_ELEMENT_PK NUMBER(10,0) NOT NULL,
			DATA_SEGMENT_PK NUMBER(10,0) NOT NULL,
			OPERATION_CODE_COLLECTION_PK NUMBER(10,0) NOT NULL,
			OP_CODE_REVISION NUMBER(10,0) NOT NULL,
			STEP_ORDER NUMBER(10,0) NOT NULL,
			SUB_STEP_ORDER NUMBER(10,0) NOT NULL
			)'; 

			Execute Immediate
			'Alter Table OPERATION_TIME_LAPSE_DATA Add Constraint OPERATION_TIME_LAPSE_DATA_PK Primary Key (OPERATION_TIME_LAPSE_DATA_PK)';
		  
			Execute Immediate
			'CREATE SEQUENCE OPERATION_TIME_LAPSE_DATA_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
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
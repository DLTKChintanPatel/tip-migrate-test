/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 13/01/2020
   versions: WEB
      issue: TQ-1673
       desc: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
  table_not_exists EXCEPTION;
  pragma exception_init(table_not_exists, -00942);
BEGIN
  filename := 'o200113a';
  res := update_begin_step(filename, '10.0.0.09');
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
	  
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'SAVE_PUBLIC'
		  and upper(table_name) = 'Q_SAVED_QUERY';
	  
	  if (v_column_exists = 0) then
		  Execute Immediate 'ALTER TABLE Q_SAVED_QUERY ADD SAVE_PUBLIC VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';	  
	  end if;

	   BEGIN
	   EXECUTE IMMEDIATE 'SELECT COUNT(*) FROM Q_SAVED_QUERY_SEC_GRP_REL';
	   EXCEPTION
		  WHEN table_not_exists THEN 
			  Execute Immediate
		  'CREATE TABLE Q_SAVED_QUERY_SEC_GRP_REL (
			Q_SAVED_QUERY_SEC_GRP_REL_PK NUMBER(10, 0) NOT NULL,
			Q_SAVED_QUERY_ID NUMBER(10, 0) NOT NULL,
			AC_SECURITY_GROUP_PK NUMBER(10, 0) NOT NULL,
			R_STATUS VARCHAR2(1 CHAR) NOT NULL,
			WHO_MODIFIED VARCHAR2(8 CHAR),
			DATE_MODIFIED DATE,
			CONSTRAINT Q_SAVED_QUERY_SEC_GRP_REL_PK PRIMARY KEY (Q_SAVED_QUERY_SEC_GRP_REL_PK)
		   )';	
		   
		  Execute Immediate
		  'CREATE SEQUENCE Q_SAVED_QUERY_SEC_GRP_REL_SEQ MINVALUE 0 MAXVALUE 9999999999999999999999999999 START WITH 1 INCREMENT BY 1 CACHE 20';

		  Execute Immediate
		  'CREATE OR REPLACE TRIGGER Q_SAVED_QUERY_SEC_GRP_REL_TR BEFORE INSERT ON Q_SAVED_QUERY_SEC_GRP_REL FOR EACH ROW WHEN ((NEW.Q_SAVED_QUERY_SEC_GRP_REL_PK IS NULL) OR (NEW.Q_SAVED_QUERY_SEC_GRP_REL_PK < 1)) BEGIN :NEW.Q_SAVED_QUERY_SEC_GRP_REL_PK := Q_SAVED_QUERY_SEC_GRP_REL_SEQ.NEXTVAL; END;';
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
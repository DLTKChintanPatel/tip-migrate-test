/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 12/04/2019
   versions: WEB
      issue: 1513
       desc: Added REVISED_BY, DATE_REVISED, RI_RECORD_REVISION and R_STATUS column in RI_SUB_TIER_ASSOCIATION. Create RI_SUB_TIER_ASSO_AUDIT table
 New Fields: REVISED_BY, DATE_REVISED, RI_RECORD_REVISION and R_STATUS
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
  already_exists exception;
  pragma exception_init(already_exists, -955);
BEGIN
  filename := 'o191204b';
  res := update_begin_step(filename, '10.0.0.08');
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
    	where upper(column_name) = 'REVISED_BY'
    		and upper(table_name) = 'RI_SUB_TIER_ASSOCIATION';
    if (v_column_exists = 0) then
    	Execute Immediate 'ALTER TABLE RI_SUB_TIER_ASSOCIATION ADD REVISED_BY varchar2(8 char)';
    end if;
    
    Select count(*) into v_column_exists
    	from user_tab_cols
    	where upper(column_name) = 'DATE_REVISED'
    		and upper(table_name) = 'RI_SUB_TIER_ASSOCIATION';
    if (v_column_exists = 0) then
    	Execute Immediate 'ALTER TABLE RI_SUB_TIER_ASSOCIATION ADD DATE_REVISED DATE';
    end if;
    
    Select count(*) into v_column_exists
    	from user_tab_cols
    	where upper(column_name) = 'RI_RECORD_REVISION'
    		and upper(table_name) = 'RI_SUB_TIER_ASSOCIATION';
    if (v_column_exists = 0) then
    	Execute Immediate 'ALTER TABLE RI_SUB_TIER_ASSOCIATION ADD RI_RECORD_REVISION number(10, 0)';
    end if;
    
    Select count(*) into v_column_exists
    	from user_tab_cols
    	where upper(column_name) = 'R_STATUS'
    		and upper(table_name) = 'RI_SUB_TIER_ASSOCIATION';
    if (v_column_exists = 0) then
    	Execute Immediate 'ALTER TABLE RI_SUB_TIER_ASSOCIATION ADD R_STATUS varchar2(1 char)';
    end if;


    Begin
			Execute Immediate
			'CREATE TABLE RI_SUB_TIER_ASSO_AUDIT (
				RI_SUB_TIER_ASSO_AUDIT_PK number(10,0) NOT NULL,
				RI_RECORD_PK number(10,0) NOT NULL,
				BUSINESS_UNIT varchar2(3 char) NOT NULL,
				SUB_TIER_SUPPLIER_NAME varchar2(80 char),
				SUB_TIER_SUPPLIER_NUMBER varchar2(30 char),
				RI_SUB_TIER_ASSOCIATION_PK number(10,0) NOT NULL,
				REVISED_BY varchar2(8 char),
				DATE_REVISED DATE,
				RI_RECORD_REVISION number(10,0),
				R_STATUS varchar2(1 char)
			)';
			
			Execute Immediate
			'ALTER TABLE RI_SUB_TIER_ASSO_AUDIT ADD CONSTRAINT RI_SUB_TIER_ASSO_AUDIT_PK PRIMARY KEY (RI_SUB_TIER_ASSO_AUDIT_PK)';
			
			Execute Immediate
			'CREATE SEQUENCE RI_SUB_TIER_ASSO_AUDIT_SEQ  MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20';
			
			Execute Immediate
			'CREATE OR REPLACE TRIGGER RI_SUB_TIER_ASSO_AUDIT_TRG BEFORE INSERT ON RI_SUB_TIER_ASSO_AUDIT FOR EACH ROW  WHEN ((NEW.RI_SUB_TIER_ASSO_AUDIT_PK IS NULL) OR (NEW.RI_SUB_TIER_ASSO_AUDIT_PK < 1)) BEGIN :NEW.RI_SUB_TIER_ASSO_AUDIT_PK := RI_SUB_TIER_ASSO_AUDIT_SEQ.NEXTVAL; END;';
		exception
		  WHEN already_exists THEN
			NULL;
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
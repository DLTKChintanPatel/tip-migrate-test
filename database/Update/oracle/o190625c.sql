/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/13/2019
   versions: WEB
      issue: 
       desc: Add IP_CRIT_REQ_TOOLS table.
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
  filename := 'o190625c';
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
		  'CREATE TABLE IP_CRIT_REQ_TOOLS (
			IP_CRIT_REQ_TOOLS_PK number(10,0) NOT NULL,
			IP_CRITERIA_PK number(10,0) NOT NULL,
			ASSET_NAME varchar2(32 char) NOT NULL,
			ASSET_TYPE varchar2(1 char) NOT NULL
		  )'; 

		  Execute Immediate
		  'Alter Table IP_CRIT_REQ_TOOLS Add Constraint IP_CRIT_REQ_TOOLS_PK Primary Key (IP_CRIT_REQ_TOOLS_PK)';
		  
		  Execute Immediate 
		  'CREATE SEQUENCE IP_CRIT_REQ_TOOLS_SEQ MINVALUE 0 START WITH 1 INCREMENT BY 1 CACHE 20'; 

		  Execute Immediate
		  'CREATE OR REPLACE TRIGGER IP_CRIT_REQ_TOOLS_TRG BEFORE INSERT ON IP_CRIT_REQ_TOOLS FOR EACH ROW WHEN ((NEW.IP_CRIT_REQ_TOOLS_PK IS NULL) OR (NEW.IP_CRIT_REQ_TOOLS_PK = 0)) BEGIN :NEW.IP_CRIT_REQ_TOOLS_PK := IP_CRIT_REQ_TOOLS_SEQ.NEXTVAL; END;'; 
		  	   exception
				  WHEN already_exists THEN
					NULL; -- suppresses ORA-00955 exception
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
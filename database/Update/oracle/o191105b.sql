/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/5/2019
    versions: 10.0.0.07
      issue: 
       desc: Create AM Type extension table
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_exists exception;
  pragma exception_init(already_exists, -955);
BEGIN
  filename := 'o191105b';
  res := update_begin_step(filename, '10.0.0.07');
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
		  'CREATE TABLE AM_TYPE_EXT (
			AM_TYPE_PK NUMBER(10,0) NOT NULL,
			BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
			AUDIT_TYPE_CODE VARCHAR2(10 char) NOT NULL,    
			TYPE_REV NUMERIC(10,0) NOT NULL,  
			NOTI_TEMPLT_WARN_USER VARCHAR2(100 char) DEFAULT ''DEFAULT AM NOTIFICATION TEMPLATE'',
			NOTI_TEMPLT_ASSIGNED VARCHAR2(100 char) DEFAULT ''DEFAULT AM NOTIFICATION TEMPLATE'',
			NOTI_TEMPLT_TO_BE_AUDITED VARCHAR2(100 char) DEFAULT ''DEFAULT AM NOTIFICATION TEMPLATE'',
			NOTI_TEMPLT_ESCALATION VARCHAR2(100 char) DEFAULT ''DEFAULT AM NOTIFICATION TEMPLATE''
		   )'; 

		  Execute Immediate
		  'ALTER TABLE AM_TYPE_EXT add constraint AM_TYPE_EXT_PK primary key (AM_TYPE_PK)';
			 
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
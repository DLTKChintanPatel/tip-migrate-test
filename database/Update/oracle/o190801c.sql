/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/01/2019
   versions: WEB
      issue: 
       desc: Create DM_TYPE_EXT_HIST for email notification settings.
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
  filename := 'o190801c';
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
	   EXECUTE IMMEDIATE 'SELECT COUNT(*) FROM DM_TYPE_EXT_HIST';
	   EXCEPTION
		  WHEN table_not_exists THEN 
			Execute Immediate 
			'CREATE TABLE DM_TYPE_EXT_HIST (
			DM_TYPE_HIST_PK NUMBER(10,0) NOT NULL,
			DM_TYPE_PK NUMBER(10,0) NOT NULL,
			TYPE_REV NUMBER(10,0) NOT NULL,
			BUSINESS_UNIT VARCHAR2(3 char) NOT NULL,
			TYPE_CODE VARCHAR2(2 char) NOT NULL,		
			USE_EMAIL_FOR_DM VARCHAR2(1 char),	
			NOTI_TEMPLT_WARN_USER VARCHAR2(100 char),
			NOTI_TEMPLT_REASSIGNED VARCHAR2(100 char),
			NOTI_TEMPLT_ESCALATION VARCHAR2(100 char)
			)'; 

			Execute Immediate
			'ALTER TABLE DM_TYPE_EXT_HIST add constraint DM_TYPE_EXT_HIST_PK primary key (DM_TYPE_HIST_PK)';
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
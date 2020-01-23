/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/05/2019
   versions: WEB
      issue: 
       desc: Create CH_TYPE_EXT table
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
  filename := 'o190805c';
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
	   EXECUTE IMMEDIATE 'SELECT COUNT(*) FROM CH_TYPE_EXT';
	   EXCEPTION
		  WHEN table_not_exists THEN 
		   Execute Immediate 
		   'CREATE TABLE CH_TYPE_EXT (
			CH_TYPE_PK number(10,0) NOT NULL,
			BUSINESS_UNIT varchar2(3 char) NOT NULL,
			TYPE_CODE varchar2(2 char) NOT NULL,
			TYPE_REV number(10,0) NOT NULL,
			USE_EMAIL_FOR_CH varchar2(1 char) DEFAULT ''T'',
			NOTI_TEMPLT_ESCALATION varchar2(100 char) DEFAULT ''Default CH Escalation Template'',
			NOTI_TEMPLT_WARN_USER varchar2(100 char) DEFAULT ''Default CH Escalation Template'',
			NOTI_TEMPLT_REASSIGNED varchar2(100 char) DEFAULT ''Default CH Notification Template''
		    )'; 

		   Execute Immediate
		   'ALTER TABLE CH_TYPE_EXT ADD CONSTRAINT CH_TYPE_EXT_PK PRIMARY KEY (CH_TYPE_PK)';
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
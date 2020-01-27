/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 08/05/2019
   versions: WEB
      issue: 
       desc: Create CA Notification Setup and populate G_NOTIFICATION_TEMPLATE defaults for CA
 New Fields: 
*/

set serveroutput on;
set escape on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_exists exception;
  pragma exception_init(already_exists, -955);
BEGIN
  filename := 'o190805f';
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
	  Begin
		Execute Immediate
		'CREATE TABLE CA_TYPE_EXT (
	    CA_TYPE_PK number(10,0) NOT NULL,
	    BUSINESS_UNIT varchar2(3 char) NOT NULL,
	    TYPE_CODE varchar2(2 char) NOT NULL,
	    TYPE_REV number(10,0) NOT NULL,
	    USE_EMAIL_FOR_CA varchar2(1 char) DEFAULT ''T'' NULL,
	    NOTI_TEMPLT_ESCALATION varchar2(100 char) DEFAULT ''Default CA Escalation Template'',
	    NOTI_TEMPLT_WARN_USER varchar2(100 char) DEFAULT ''Default CA Escalation Template'',
	    NOTI_TEMPLT_REASSIGNED varchar2(100 char) DEFAULT ''Default CA Notification Template''
	    )';
	  
		Execute Immediate
	   'ALTER TABLE CA_TYPE_EXT ADD CONSTRAINT CA_TYPE_EXT_PK PRIMARY KEY (CA_TYPE_PK)';
		exception
		  WHEN already_exists THEN
			NULL; -- suppresses ORA-00955 exception
		end;
	  
	  Begin
		Execute Immediate
		'CREATE TABLE CA_TYPE_EXT_HIST (
		CA_TYPE_HIST_PK number(10,0) NOT NULL,
		BUSINESS_UNIT varchar2(3 char) NOT NULL,
		TYPE_CODE varchar2(2 char) NOT NULL,
		TYPE_REV number(10,0) NOT NULL,
		USE_EMAIL_FOR_CA varchar2(1 char) DEFAULT ''T'',
		NOTI_TEMPLT_ESCALATION varchar2(100 char) DEFAULT ''Default CA Escalation Template'',
		NOTI_TEMPLT_WARN_USER varchar2(100 char) DEFAULT ''Default CA Escalation Template'',
		NOTI_TEMPLT_REASSIGNED varchar2(100 char) DEFAULT ''Default CA Notification Template''
		)';
		  
		Execute Immediate
		'ALTER TABLE CA_TYPE_EXT_HIST ADD CONSTRAINT CA_TYPE_EXT_HIST_PK PRIMARY KEY (CA_TYPE_HIST_PK)';
	  
		exception
		  WHEN already_exists THEN
			NULL; -- suppresses ORA-00955 exception
		end;
	  
	  Execute Immediate
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT) SELECT DISTINCT ''Default CA Notification Template'',BUSINESS_UNIT,''CA'',''TIPQA Alert'',''SMTP_USERNAME'',''Corrective Action Default Notification CA Document \&lt;CA Number\&gt; at Status \&lt;CA Status\&gt; in Business Unit \&lt;CORRECT.BUSINESS_UNIT\&gt; was assigned to \&lt;CORRECT.CA_WHO_RESP\&gt; (\&lt;AC_IDS.FIRSTNAME, LASTNAME, EMAIL\&gt;) on \&lt;CORRECT.DATE_MODIFIED\&gt;'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A''';
	  
	  Execute Immediate
	  'INSERT INTO G_NOTIFICATION_TEMPLATE (DESCRIPTION,BUSINESS_UNIT,MODULE_TYPE,SUBJECT,FROM_EMAIL,CONTENT) SELECT DISTINCT ''Default CA Escalation Template'',BUSINESS_UNIT,''CA'',''TIPQA Alert'',''SMTP_USERNAME'',''Corrective \&lt;CA Number\&gt; Part Number \&lt;Part Number\&gt; in Business Unit \&lt;CORRECT.BUSINESS_UNIT\&gt; is assigned to \&lt;CORRECT.CA_WHO_RESP\&gt; (\&lt;AC_IDS.FIRSTNAME, LASTNAME, EMAIL\&gt;) with action overdue and has been escalated.'' FROM G_BUSINESS_UNIT WHERE R_STATUS = ''A''';
	  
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
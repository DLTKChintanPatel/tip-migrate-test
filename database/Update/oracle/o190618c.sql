/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Travis
       date: 06/18/2019
   versions: WEB
      issue: 
       desc: Add a new Allow Create and Schedule Audits field that is not-null and defaulting to 'F' to the AM PW Admin table.
	         Set ALW_CREATE_SCHED_AUDIT to 'T' for Security Groups where Menu Item Access Key 'frmAmAuditMaint' = 'E'.
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o190618c';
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
	Select count(*) into v_column_exists
	from user_tab_cols
	where upper(column_name) = 'ALW_CREATE_SCHED_AUDIT'
	and upper(table_name) = 'AM_PWADMIN';
	  
	if (v_column_exists = 0) then
		Execute Immediate 'ALTER TABLE AM_PWADMIN ADD ALW_CREATE_SCHED_AUDIT VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';  
	end if;

	  Execute Immediate
	  'UPDATE
		 AM_PWADMIN
	   SET
		 AM_PWADMIN.ALW_CREATE_SCHED_AUDIT = ''T''
	   WHERE
	     (AM_PWADMIN.SECURITY_GROUP, AM_PWADMIN.BUSINESS_UNIT) IN
	     (SELECT MODULE_ACCESS.SECURITY_GROUP, MODULE_ACCESS.BUSINESS_UNIT
	      FROM AC_MODULE_ACCESS MODULE_ACCESS INNER JOIN AC_MENU MENU ON MODULE_ACCESS.MENU_ID = MENU.MENU_ID
	      WHERE MODULE_ACCESS.ACCESS_TYPE = ''E'' AND MENU.MENU_ITEM = ''frmAmAuditMaint'')';
	  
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
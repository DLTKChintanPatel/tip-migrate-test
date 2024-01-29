/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/02/2021
   versions: 10.0.0.16
      issue: TWJ-3712
       desc: Add default IP_PWADMIN rows for security group and bu pair if not already exists
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  BusinessUnit varchar2(3 char);
  AcSecGroup varchar2(10 char);
   
  CURSOR ac_security_group_cursor is 
    SELECT SECURITY_GROUP, BUSINESS_UNIT FROM AC_SECURITY_GROUP;
BEGIN
  filename := 'o210212a';
  res := update_begin_step(filename, '10.0.0.16');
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
	  OPEN ac_security_group_cursor; 
	   LOOP 
	   FETCH ac_security_group_cursor into AcSecGroup, BusinessUnit; 
		  EXIT WHEN ac_security_group_cursor%notfound;    
		DECLARE ip_pwAdmin_exits number := 0;
		BEGIN
		   SELECT COUNT(*) INTO ip_pwAdmin_exits FROM IP_PWADMIN WHERE BUSINESS_UNIT = BusinessUnit AND SECURITY_GROUP = AcSecGroup ;      	
	    IF (ip_pwAdmin_exits = 0) THEN
		  INSERT INTO IP_PWADMIN (SECURITY_GROUP, MOD_SPECIFIC_HLP, MOD_SPECIFIC_MOTD, EDIT_CLOSED_INSP, EDIT_CLOSED_QTY, EDIT_CLOSED_SERIAL, BUSINESS_UNIT, USE_TEMPLATES, INSERT_CRITERIA, ALLOW_EDIT_KEY_DATA, ALLOW_OFFLINE, ALLOW_UNLOCK_OFFLINE, ALLOW_CONFIG_UPDATE, ALLOW_VIEW_EDIT_INSPECTIONS, ALLOW_EDIT_INSPECT_BY, ALLOW_COMPLETE_INSPECTION, ALLOW_UNCHECK_FAI_COMPLETE, ALLOW_CHECK_FAI_REC_COMPLETE, ALLOW_EDIT_CLS_INSP_CRIT, ALLOW_CONFIG_CREATE, ALLOW_INSPECT_REVERSE, ALLOW_IP_CRITERIA_IMPORT, ALLOW_IP_RESULTS_IMPORT, ALLOW_INSP_DELETE)
          VALUES (AcSecGroup, 'F', 'T', 'T', 'T', 'T', BusinessUnit, 'F', 'F', 'F', 'F', 'F', 'F', 'T', 'F', 'T', 'F', 'F', 'T', 'F', 'F', 'F', 'F', 'F');

		 END IF;
		 EXCEPTION
		 WHEN no_data_found THEN
			NULL;
		END;
	   END LOOP; 
	   CLOSE ac_security_group_cursor; 
	  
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
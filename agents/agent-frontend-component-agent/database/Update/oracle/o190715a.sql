/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/15/2019
   versions: WEB
      issue: 
       desc: Add new security parameters for background processes
 New Fields: ALW_APPLY_VIEW, ALW_PREVIEW_VIEW_RESULTS, ALW_ACCESS_CONFIGURE_SCHEMA, ALW_DELETE_INTERFACE_PROFILE, ALW_ADD_EDIT_INTERFACE_PROFILE
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o190715a';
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
		Execute Immediate
		'ALTER TABLE AC_PWADMIN ADD ALW_APPLY_VIEW VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE AC_PWADMIN ADD ALW_PREVIEW_VIEW_RESULTS VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE AC_PWADMIN ADD ALW_ACCESS_CONFIGURE_SCHEMA VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
      
	  BEGIN
		Execute Immediate
		'ALTER TABLE AC_PWADMIN ADD ALW_DELETE_INTERFACE_PROFILE VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
	  'ALTER TABLE AC_PWADMIN ADD ALW_ADD_EDIT_INTERFACE_PROFILE VARCHAR2(1 CHAR) DEFAULT (''F'') NOT NULL';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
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
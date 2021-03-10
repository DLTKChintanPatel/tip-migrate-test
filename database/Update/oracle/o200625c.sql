/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/19/2020
   versions: WEB
      issue: TWJ-10
       desc: Add new columns in G_SETUP, AC_SECURITY_GROUP, G_DASHBOARD_CONFIG_WEB to accommodate dashboard freeform dataset and scheduling functionality
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200625c';
  res := update_begin_step(filename, '10.0.0.13');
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
		Execute Immediate 'ALTER TABLE G_SETUP ADD ALW_FREEFORM_DATASET VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE AC_SECURITY_GROUP_EXT ADD ALW_USR_USE_FREEFORM_DATASET VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE G_DASHBOARD_CONFIG_WEB ADD IS_DEFINED VARCHAR2(1 CHAR) DEFAULT ''T'' NOT NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE G_DASHBOARD_CONFIG_WEB ADD EXECUTE_BUSINESS_UNIT VARCHAR2(3 CHAR)';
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

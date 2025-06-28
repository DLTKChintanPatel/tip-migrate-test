/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 06/25/2020
   versions: WEB
      issue: TWJ-10
       desc: Updating ALW_USR_TO_USE_FREEFORM_DATASET to match ALLOW_DASHBOARD_CONFIG field
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -1499);
BEGIN
  filename := 'o200625h';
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
		Execute Immediate 'UPDATE AC_SECURITY_GROUP_EXT 
		SET AC_SECURITY_GROUP_EXT.ALW_USR_USE_FREEFORM_DATASET =  NVL((SELECT AC_SECURITY_GROUP.ALLOW_DASHBOARD_CONFIG 
		FROM AC_SECURITY_GROUP
		WHERE AC_SECURITY_GROUP_EXT.AC_SECURITY_GROUP_PK = AC_SECURITY_GROUP.AC_SECURITY_GROUP_PK), ''F'')';
	  EXCEPTION
	    WHEN column_not_exists THEN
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
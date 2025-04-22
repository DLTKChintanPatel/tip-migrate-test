/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/24/2021
   versions: 10.0.0.16
      issue: TWJ-5821
       desc: New column REQUIRE_COMPLETE_CM in Table DM_TYPE_EXT and DM_TYPE_EXT_HIST and
	   		     New column APPLIES_TO_CM in Table G_UI_ELEMENTS and
			       New column REQUIRE_COMPLETE_CM in Table G_PLANNING_APPROVAL_TYPE
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  editionable_error EXCEPTION;
  PRAGMA EXCEPTION_INIT(editionable_error, -38824);
BEGIN
  filename := 'o210924i';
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
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE DM_TYPE_EXT ADD REQUIRE_COMPLETE_CM VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE DM_TYPE_EXT_HIST ADD REQUIRE_COMPLETE_CM VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE G_UI_ELEMENTS ADD APPLIES_TO_CM VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE G_PLANNING_APPROVAL_TYPE ADD REQUIRE_COMPLETE_CM VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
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

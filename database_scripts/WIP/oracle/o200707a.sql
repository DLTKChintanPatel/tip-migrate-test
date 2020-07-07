/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: tab
       date: 07/07/2020
   versions: WEB
      issue: TWJ-274
       desc: Updating RI_SETUP and IP_SETUP to include the column AUTO_EXP_CRIT_INSTR, defaulting to 'F'
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200707a';
  res := update_begin_step(filename, '10.0.0.14');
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
      Execute Immediate 'ALTER TABLE G_BUSINESS_UNIT ADD ESC_LEVEL_LIMIT NUMBER(10, 0) NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;

	  BEGIN
      Execute Immediate 'ALTER TABLE G_BUSINESS_UNIT ADD ESC_LIMIT_EXC_CONTACT VARCHAR2(8 CHAR) NULL';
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
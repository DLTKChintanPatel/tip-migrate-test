/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/13/2020
   versions: 10.0.0.14
      issue: TWJ-493
       desc: increase field length of IP_INIT_AUTO_LEVEL, IP_DFLT_INSP_LEVEL, SAMP_MTHD_DFLT, INSP_LEVEL_DFLT in IP_SETUP table
       			 and RI_INIT_AUTO_LEVEL, RI_DFLT_INSP_LEVEL, SAMP_MTHD_DFLT, INSP_LEVEL_DFLT in RI_SETUP table
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o200713d';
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
			Execute Immediate 'alter table IP_SETUP modify IP_INIT_AUTO_LEVEL varchar2(20 char)';
	  EXCEPTION
      WHEN column_not_exists THEN
        NULL;
    END;


    BEGIN
		  Execute Immediate 'alter table IP_SETUP modify IP_DFLT_INSP_LEVEL varchar2(20 char)';
		EXCEPTION
      WHEN column_not_exists THEN
        NULL;
    END;


    BEGIN
			Execute Immediate 'alter table IP_SETUP modify SAMP_MTHD_DFLT varchar2(20 char)';
		EXCEPTION
      WHEN column_not_exists THEN
        NULL;
    END;


    BEGIN
			Execute Immediate 'alter table IP_SETUP modify INSP_LEVEL_DFLT varchar2(20 char)';
		EXCEPTION
      WHEN column_not_exists THEN
        NULL;
    END;


		BEGIN
			Execute Immediate 'alter table RI_SETUP modify RI_INIT_AUTO_LEVEL varchar2(20 char)';
		EXCEPTION
      WHEN column_not_exists THEN
        NULL;
    END;


    BEGIN
			Execute Immediate 'alter table RI_SETUP modify RI_DFLT_INSP_LEVEL varchar2(20 char)';
		EXCEPTION
      WHEN column_not_exists THEN
        NULL;
    END;


    BEGIN
			Execute Immediate 'alter table RI_SETUP modify SAMP_MTHD_DFLT varchar2(20 char)';
		EXCEPTION
      WHEN column_not_exists THEN
        NULL;
    END;


    BEGIN
			Execute Immediate 'alter table RI_SETUP modify INSP_LEVEL_DFLT varchar2(20 char)';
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
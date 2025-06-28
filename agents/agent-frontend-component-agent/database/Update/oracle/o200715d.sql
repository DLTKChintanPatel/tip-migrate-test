/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/15/2020
    versions: 10.0.0.14
      issue: TWJ-532
       desc: Add ENTID_LD_DO_DAAC, ENTID_UN_DUNS, ENTID_D_CAGE_CODE columns to STG_VENDOR_SITES table 
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  object_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
BEGIN
  filename := 'o200715d';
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
		Execute Immediate 'ALTER TABLE STG_VENDOR_SITES ADD ENTID_LD_DO_DAAC VARCHAR2(10 char)';
		EXCEPTION
			WHEN column_exists THEN
			  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE STG_VENDOR_SITES ADD ENTID_UN_DUNS VARCHAR2(10 char)';
		EXCEPTION
			WHEN column_exists THEN
			  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE STG_VENDOR_SITES ADD ENTID_D_CAGE_CODE VARCHAR2(10 char)';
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
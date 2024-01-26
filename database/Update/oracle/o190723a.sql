/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 07/23/2019
    versions: 7.10.10
      issue: 35312
       desc: Add Setup fields for Criteria importing
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o190723a';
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
		'alter table IP_SETUP add ENABLE_IP_CRITERIA_IMPORT varchar2(1 char) default ''F''';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'alter table RI_SETUP add ENABLE_RI_CRITERIA_IMPORT varchar2(1 char) default ''F''';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'alter table IP_PWADMIN add ALLOW_IP_CRITERIA_IMPORT varchar2(1 char) default ''F''';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
      
	  BEGIN
		Execute Immediate
		'alter table IP_PWADMIN add ALLOW_IP_RESULTS_IMPORT varchar2(1 char) default ''F''';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'alter table RI_PWADMIN add ALLOW_RI_CRITERIA_IMPORT varchar2(1 char) default ''F''';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'alter table RI_PWADMIN add ALLOW_RI_RESULTS_IMPORT varchar2(1 char) default ''F''';  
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
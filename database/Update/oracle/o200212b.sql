/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: rjw
       date: 02/06/2020
    versions: 7.10.13
      issue: 39311
       desc: Add option to store Attachments to the file system
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  already_not_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(already_not_null, -1442);
BEGIN
  filename := 'o200212b';
  res := update_begin_step(filename, '10.0.0.12');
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
		Execute Immediate 'alter table G_SETUP add STORE_ATTACHMENTS_TO_FILE varchar2(1 char)';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  BEGIN
		Execute Immediate 'alter table G_SETUP add FILE_STORAGE_PATH varchar2(255 char)';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	  Execute Immediate 'UPDATE G_SETUP set STORE_ATTACHMENTS_TO_FILE = ''F'' where STORE_ATTACHMENTS_TO_FILE is null';
	  
	  BEGIN
		Execute Immediate 'alter table G_SETUP modify STORE_ATTACHMENTS_TO_FILE varchar2(1 char) not null';
	  EXCEPTION
	    WHEN already_not_null THEN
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
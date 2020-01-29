/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Paul
       date: 12/05/2019
   versions: 10.0.0.08
      issue: 38587
       desc: create extension table for g_auto_level to hold revised date/who information
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_exists exception;
  pragma exception_init(already_exists, -955);
BEGIN
  filename := 'o191205b';
  res := update_begin_step(filename, '10.0.0.08');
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
	  Begin
			Execute Immediate
			'CREATE TABLE G_AUTO_LEVEL_EXT (
			  G_AUTO_LEVEL_PK NUMBER(10) NOT NULL,
			  REVISED_BY VARCHAR2(8 CHAR) NOT NULL,
			  DATE_REVISED DATE NOT NULL
			)';
			
			Execute Immediate
			'CREATE UNIQUE INDEX G_AUTO_LEVEL_EXT001 ON G_AUTO_LEVEL_EXT (G_AUTO_LEVEL_PK)';
		exception
		  WHEN already_exists THEN
			NULL;
		end;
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
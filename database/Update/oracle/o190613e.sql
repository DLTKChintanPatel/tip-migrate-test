/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/30/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: SHELF_LIFE_EXPIRE_VALIDATE, SHELF_LIFE_WIP_EXPIRE_VALIDATE, SHELF_LIFE_EXPIRATION, SHELF_LIFE_WIP_EXPIRATION
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190613e';
  res := update_begin_step(filename, '7.10.9');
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
	  Execute Immediate
	  'ALTER TABLE SN_SETUP_EXT ADD SHELF_LIFE_EXPIRE_VALIDATE VARCHAR2(1 char) DEFAULT (''O'') NOT NULL';
	  
	  Execute Immediate
	  'ALTER TABLE SN_SETUP_EXT ADD SHELF_LIFE_WIP_EXPIRE_VALIDATE VARCHAR2(1 char) DEFAULT (''O'') NOT NULL';
	  
	  Execute Immediate
	  'ALTER TABLE SN_LOWER_LEVEL_EXT ADD SHELF_LIFE_EXPIRATION DATE';
	  
	  Execute Immediate
	  'ALTER TABLE SN_LOWER_LEVEL_EXT ADD SHELF_LIFE_WIP_EXPIRATION DATE';
	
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
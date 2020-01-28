/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/28/2019
   versions: WEB
      issue: 
       desc: Create SN_LOWER_LEVEL_EXT table
 New Fields: 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  already_exists EXCEPTION;
  pragma exception_init(already_exists, -955);
BEGIN
  filename := 'o190528a';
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
    BEGIN
     Execute Immediate 
  	  'create table SN_LOWER_LEVEL_EXT (
  	    SN_LOWER_LEVEL_PK number(10,0) NOT NULL,
  	    CONTAINER varchar2(50 char),
  	    INVENTORY_ITEM_NUMBER varchar2(20 char),
  	    TRACE_BY_INVENTORY_ITEM_NUMBER varchar2(1 char) DEFAULT (''F'') NOT NULL
  	  )'; 

  	  Execute Immediate
  	  'alter table SN_LOWER_LEVEL_EXT add CONSTRAINT SN_LOWER_LEVEL_EXT_PK PRIMARY KEY (SN_LOWER_LEVEL_PK)';
      exception
        WHEN already_exists THEN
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
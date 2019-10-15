/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: mwi
       date: 08/16/2019
   versions: 7.10
      issue: WEB
       desc: Correct table name
*/ 

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190816d';
  res := update_begin_step(filename, '7.10.11');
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
	  'update q_field set DB_FIELD = ''RI_SUB_TIER_ASSOCIATION.SUB_TIER_SUPPLIER_NAME'' where id = 830';
	  
	  Execute Immediate
	  'update q_field set DB_FIELD = ''RI_SUB_TIER_ASSOCIATION.SUB_TIER_SUPPLIER_NUMBER'' where id = 831';
	  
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
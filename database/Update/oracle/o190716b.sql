/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2018
    mods by: Monte Irish
       date: 7/16/2019
   versions: TIPQA Web 10.0.0.04
      issue: 35311
       desc: Add additional field for attachment and purchasing detail logging 
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190716b';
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
	  Execute Immediate
	  'alter table G_TRANSACT_LOG add ATTACHMENT_GRP number(10,0)';
	  
	  Execute Immediate
	  'alter table G_TRANSACT_LOG add PROPRIETARY varchar2(1 char)';
	  
      Execute Immediate
	  'alter table G_TRANSACT_LOG add PO_NUMBER varchar2(20 char)';
	  
	  Execute Immediate
	  'alter table G_TRANSACT_LOG add PO_LINE number(10,0)';
	  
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
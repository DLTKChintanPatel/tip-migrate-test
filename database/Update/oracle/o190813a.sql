/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Niraj Patel
       date: 08/13/2019
   versions: 10.0.0-TIPWEB.05	
      issue: Unknown
       desc: Script to add CA Status field in CA query builder quick find
 New Fields: N/A
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_rocord_exists number := 0;
BEGIN
  filename := 'o190813a';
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
	  Select count(*) into v_rocord_exists from Q_TYPE_QUICKFIELD where (Q_FIELD_ID = 81 AND Q_TYPE = 'CA');
	  if (v_rocord_exists = 0) then
		Execute Immediate 'insert into Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER, Q_OP_GROUP_NAME, MRU_NAME, MODAL_NAME) values (''CA'', 81, 2, null, null, null)';
	  end if;
	  
	  Execute Immediate
	  'UPDATE Q_TYPE_QUICKFIELD SET Q_ORDER = Q_ORDER + 1 where Q_TYPE = ''CA'' and Q_FIELD_ID not in (53, 81)';
	  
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
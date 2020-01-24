/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 08/16/2019
   versions: 7.10
      issue: WEB
       desc: 
*/ 

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_rocord_exists number := 0;
BEGIN
  filename := 'o190816e';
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
	  Select count(*) into v_rocord_exists from q_join where (JOIN_TABLE = 'RI_SUB_TIER_ASSOCIATION' AND Q_TYPE = 'RI' AND JOIN_TEXT = 'JOIN RI_SUB_TIER_ASSOCIATION ON RI_SUB_TIER_ASSOCIATION.RI_RECORD_PK = RI_RECORD.RI_RECORD_PK');
	  if (v_rocord_exists = 0) then
		  Execute Immediate
		  'insert into q_join (JOIN_TABLE, Q_TYPE, JOIN_TEXT, JOIN_LEVEL) values (''RI_SUB_TIER_ASSOCIATION'', ''RI'', ''JOIN RI_SUB_TIER_ASSOCIATION ON RI_SUB_TIER_ASSOCIATION.RI_RECORD_PK = RI_RECORD.RI_RECORD_PK'', 1)';
	  end if;
	  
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
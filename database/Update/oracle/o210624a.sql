/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 06/24/2021
   versions: 10.0.0.16
      issue: TWJ-3063
       desc: Increase the length of Asset_name field to 80, as Tool Family has length 80 and tool number has max length 32 
       Tables: RI_CRIT_REQ_TOOLS, GT_CRIT_REQ_TOOLS, IP_CRIT_REQ_TOOLS, OP_CRIT_REQ_TOOLS
*/
set serveroutput on;
DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o210624a';
  res := update_begin_step(filename, '10.0.0.16');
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

	  Execute Immediate 'ALTER TABLE RI_CRIT_REQ_TOOLS MODIFY ASSET_NAME VARCHAR2(80 char)';
	  
    Execute Immediate 'ALTER TABLE GT_CRIT_REQ_TOOLS MODIFY ASSET_NAME VARCHAR2(80 char)';
	  
    Execute Immediate 'ALTER TABLE IP_CRIT_REQ_TOOLS MODIFY ASSET_NAME VARCHAR2(80 char)';
	  
    Execute Immediate 'ALTER TABLE OP_CRIT_REQ_TOOLS MODIFY ASSET_NAME VARCHAR2(80 char)';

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

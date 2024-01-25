/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Travis
       date: 08/16/2019
   versions: 7.10
      issue: 36879
       desc: Add comments mtsn and attachment group fields to SR Qualitative Analysis records.
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o190820b';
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
	  BEGIN
		Execute Immediate
		'ALTER TABLE SR_QIC_RANKS ADD COMMENTS_MTSN NUMBER(10, 0)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	   
	  BEGIN
		Execute Immediate
		'ALTER TABLE SR_QIC_RANKS ADD ATTACHMENT_GRP NUMBER(10, 0)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  Execute Immediate
	  'UPDATE SR_QIC_RANKS SET ATTACHMENT_GRP = 0 WHERE ATTACHMENT_GRP IS NULL';
	  
	  Execute Immediate
	  'ALTER TABLE SR_QIC_RANKS MODIFY ATTACHMENT_GRP NUMBER(10, 0) NOT NULL';
	  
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
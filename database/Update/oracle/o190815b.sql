/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2017
    mods by: Travis
       date: 08/15/2019
   versions: 7.10
      issue: 
       desc: Add new columns in SN_TRANS tables.
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o190815b';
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
		'ALTER TABLE SN_TRANS_CURR ADD SUPERVISOR VARCHAR2(8 CHAR)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE SN_TRANS_CURR ADD COMMENTS_MTSN NUMBER(10, 0)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE SN_TRANS_CURR ADD ATTACHMENT_GRP NUMBER(10, 0)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE SN_TRANS_CURR_AUDIT ADD SUPERVISOR VARCHAR2(8 CHAR)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE SN_TRANS_CURR_AUDIT ADD COMMENTS_MTSN NUMBER(10, 0)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE SN_TRANS_CURR_AUDIT ADD ATTACHMENT_GRP NUMBER(10, 0)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE SN_TRANS_HIST ADD SUPERVISOR VARCHAR2(8 CHAR)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE SN_TRANS_HIST ADD COMMENTS_MTSN NUMBER(10, 0)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE SN_TRANS_HIST_AUDIT ADD SUPERVISOR VARCHAR2(8 CHAR)';  
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE SN_TRANS_HIST_AUDIT ADD COMMENTS_MTSN NUMBER(10, 0)';  
      EXCEPTION
      WHEN column_exists THEN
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
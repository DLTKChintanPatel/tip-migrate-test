/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Niraj J Patel
       date: 05/10/2019
   versions: 7.10.9
      issue: 36591
       desc: Need new field to have ability to capture the data at Operation Level or Piece level
 New Fields: DATA_CAPTURE_LEVEL	
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o190510a';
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
		'alter table SN_CUSTOM_DATA add SERIAL_NUM varchar2(40 char)';
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'alter table SN_CUSTOM_DATA add SN_TRANS_HIST_SNSN number(10, 0)'; 
      EXCEPTION
      WHEN column_exists THEN
        NULL;
      END;  
	  
	  Execute Immediate
	  'UPDATE SN_CUSTOM_DATA SET SN_TRANS_HIST_SNSN = 0';
	  
	  Execute Immediate
	  'alter table SN_CUSTOM_DATA modify (SN_TRANS_HIST_SNSN not null)';
	  
	  Execute Immediate
	  'drop index SN_CUSTOM_DATA001';
	  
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
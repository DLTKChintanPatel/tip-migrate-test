/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 9/26/2019
   versions: 10.0.0.06
      issue: 
       desc: Correct numbering of the sequence
 New Fields: 
   
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190926a';
  res := update_begin_step(filename, '10.0.0.06');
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
	  EXECUTE IMMEDIATE
	  'DROP SEQUENCE G_OPERATION_EXT_SEQ';
	  
	  EXECUTE IMMEDIATE
	  'BEGIN DECLARE seqval NUMBER; BEGIN SELECT (NVL(MAX(OPERATION_EXT_ID),0) + 1) INTO seqval FROM G_OPERATION_EXT; execute immediate(''CREATE SEQUENCE G_OPERATION_EXT_SEQ MINVALUE 0 START WITH ''||seqval||''INCREMENT BY 1 CACHE 20''); END; END;';
	  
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
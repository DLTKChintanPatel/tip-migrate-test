/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Riley
       date: 08/06/2020
   versions: 10.0.0.14
      issue: TWJ-817
       desc: CH Cases stuck on WC, unable to be processed or reversed
*/

set serveroutput on;
DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200806e';
  res := update_begin_step(filename, '10.0.0.14');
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
		execute immediate 
		'UPDATE CH_IDENTIFICATION SET CH_STATUS = ''NEW'' WHERE CH_STATUS = ''WC''';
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

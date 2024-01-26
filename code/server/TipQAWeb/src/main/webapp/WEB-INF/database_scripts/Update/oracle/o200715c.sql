/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 07/15/2020
   versions: 10.0.0.14
      issue: TWJ-533
      desc: Add Auto Close Below Extended Cost column into NC_TYPE_EXT and NC_TYPE_EXT_HIST
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200715c';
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

	  BEGIN
		Execute Immediate 'ALTER TABLE NC_TYPE_EXT ADD AUTO_CLOSE_BELOW_EXTENDED_COST NUMBER(15, 4) NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;

    BEGIN
		Execute Immediate 'ALTER TABLE NC_TYPE_EXT_HIST ADD AUTO_CLOSE_BELOW_EXTENDED_COST NUMBER(15, 4) NULL';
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
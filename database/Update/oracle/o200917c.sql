/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/17/2020
   versions: 10.0.0.15
      issue: TWJ-1032
       desc: Add  ATTACHMENT_GRP column into CA_AGING, CH_AGING, DM_AGING and NC_AGING table
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o200917c';
  res := update_begin_step(filename, '10.0.0.15');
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
			Execute Immediate 'alter table CA_AGING add ATTACHMENT_GRP number(10,0)';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;
		  
		  
		  BEGIN
			Execute Immediate 'alter table CH_AGING add ATTACHMENT_GRP number(10,0)';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;
		  
		  BEGIN
			Execute Immediate 'alter table DM_AGING add ATTACHMENT_GRP number(10,0)';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;
		  
		  BEGIN
			Execute Immediate 'alter table NC_AGING add ATTACHMENT_GRP number(10,0)';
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
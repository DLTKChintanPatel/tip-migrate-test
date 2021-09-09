/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 09/09/2021
      issue: TWJ-4668
       desc: Fix unique index for RSK_TYPE_CA_TYPE_REL.
*/
set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  object_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
BEGIN
  filename := 'o210909d';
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

        begin
    		Execute Immediate 'drop index RSK_TYPE_CA_TYPE_REL001';
        exception
            when object_not_exists then null;
        end;
        
        begin
    		Execute Immediate 'create unique index RSK_TYPE_CA_TYPE_REL001 on RSK_TYPE_CA_TYPE_REL (RSK_TYPE, CA_TYPE, RISK_IMPACT, BUSINESS_UNIT)';
        exception
            when object_exists then null;
            when table_not_exists then null;
        end;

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
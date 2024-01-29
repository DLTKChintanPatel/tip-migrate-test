/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 07/13/2020
   versions: 10.0.0.14
      issue: TWJ-233
       desc: ADD ALLOW_BATCH_OP_COMPLETION IN G_OPERATION_EXT TABLE AND ACTIVATE_WO_BATCH_PROCESSING AND ACTIVATE_OP_WITNESS IN G_BUSINESS_UNIT
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o200713d';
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
	      Execute Immediate 'alter table G_OPERATION_EXT add ALLOW_GROUP_OP_COMPLETION varchar2(1 char)';
	    EXCEPTION
	      WHEN column_exists THEN
	        NULL;
	    END;
		
		BEGIN
	      Execute Immediate 'alter table G_BUSINESS_UNIT add ACTIVATE_WO_GROUP_PROCESSING varchar2(1 char)';
	    EXCEPTION
	      WHEN column_exists THEN
	        NULL;
	    END;
		
		BEGIN
	      Execute Immediate 'alter table G_BUSINESS_UNIT add ACTIVATE_OP_WITNESS varchar2(1 char)';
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
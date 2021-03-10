/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 04/03/2020
   versions: 10.0.0.11
      issue: Ontime 40300
       desc: altering UL_WORK_ORDER column to nullable
*/

set serveroutput on;


DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  allready_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(allready_null, -1451);
BEGIN
  filename := 'o200403b';
  res := update_begin_step(filename, '10.0.0.11');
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
      Execute Immediate 'ALTER TABLE STG_SN_CONFIG MODIFY UL_WORK_ORDER VARCHAR2(50 CHAR) NULL';
    EXCEPTION
      WHEN allready_null THEN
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
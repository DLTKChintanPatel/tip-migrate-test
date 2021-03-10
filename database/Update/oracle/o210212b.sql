/*
   Quality Database Modification Oracle Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 02/12/2021
   versions: 10.0.0.16
      issue: TWJ-3778
       desc: Droping Unnecessary Columns PO_DELIVERY_LOTS and PO_DELIVERY_PIECES From SR_SETUP and SR_SETUP_HIST
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o210212b';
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

        BEGIN
          Execute Immediate 'ALTER TABLE SR_SETUP DROP COLUMN  PO_DELIVERY_LOTS';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;
	
		BEGIN
          Execute Immediate 'ALTER TABLE SR_SETUP DROP COLUMN PO_DELIVERY_PIECES';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;
		
		BEGIN
          Execute Immediate 'ALTER TABLE SR_SETUP_HIST DROP COLUMN  PO_DELIVERY_LOTS';
        EXCEPTION
          WHEN column_not_exists THEN
            NULL;
        END;
	
		BEGIN
          Execute Immediate 'ALTER TABLE SR_SETUP_HIST DROP COLUMN PO_DELIVERY_PIECES';
        EXCEPTION
          WHEN column_not_exists THEN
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
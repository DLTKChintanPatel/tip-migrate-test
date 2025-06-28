/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Riley
       date: 02/02/2022
   versions: 10.0.0.17
      issue: TWJ-6176
       desc: Create the ability to automatically assign a serial number based on the work order #
*/

set serveroutput on;

DECLARE
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o220203c';
  res := update_begin_step(filename, '10.0.0.17');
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
	  Execute Immediate 'ALTER TABLE G_ITEM_MASTER_EXT ADD AUTO_GEN_SN_WORK_ORDER VARCHAR2(1 CHAR) DEFAULT ''F''';

	EXCEPTION
	  WHEN column_exists THEN
		NULL;
	END;
    
    BEGIN
	  Execute Immediate 'ALTER TABLE G_ITEM_MASTER_EXT ADD WO_SN_SUFF_PATTERN VARCHAR2(20 CHAR)';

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

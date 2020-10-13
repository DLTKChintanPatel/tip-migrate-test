/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 10/13/2020
   versions: 10.0.0.15
      issue: TWJ-1873
       desc: Add PURGE_DB_RECORDS_OLDER_THAN column and change current value of PRINT_CSV_LBL_FILE in G_BUSINESS_UNIT
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o201013d';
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
		Execute Immediate
		'UPDATE G_BUSINESS_UNIT SET PRINT_CSV_LBL_FILE = ''C'' WHERE PRINT_CSV_LBL_FILE = ''T''';
		
		Execute Immediate
		'UPDATE G_BUSINESS_UNIT SET PRINT_CSV_LBL_FILE = ''P'' WHERE PRINT_CSV_LBL_FILE = ''F''';
		
		BEGIN
			Execute Immediate 'ALTER TABLE G_BUSINESS_UNIT ADD PURGE_DB_RECORDS_OLDER_THAN NUMBER(10, 0) DEFAULT 0';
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
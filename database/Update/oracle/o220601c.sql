/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 06/01/2022
   versions: 10.0.0.17
   issue: TWJ-8052
   desc: Increase ALTERNATE to 60 characters for RSK_RECORD_HIST,RSK_RECORD,FME_RECORD_HIST,FME_RECORD,
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
  already_not_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(already_not_null, -1442);
  
BEGIN
  filename := 'o220601c';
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
		Execute Immediate 'ALTER TABLE RSK_RECORD MODIFY ALTERNATE VARCHAR2(60 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN NULL;
        WHEN column_not_exists THEN NULL;
    END;
	
	BEGIN
		Execute Immediate 'ALTER TABLE RSK_RECORD_HIST MODIFY ALTERNATE VARCHAR2(60 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN NULL;
        WHEN column_not_exists THEN NULL;
    END;
	
	BEGIN
		Execute Immediate 'ALTER TABLE FME_RECORD MODIFY ALTERNATE VARCHAR2(60 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN NULL;
        WHEN column_not_exists THEN NULL;
    END;
	
	BEGIN
		Execute Immediate 'ALTER TABLE FME_RECORD_HIST MODIFY ALTERNATE VARCHAR2(60 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN NULL;
        WHEN column_not_exists THEN NULL;
    END;
	
	BEGIN
	   Execute Immediate 
	  	'UPDATE G_CHAR_MNGMNT_PART_NUM_REL SET PART_NUMBER = ''N/A'' where PART_NUMBER is null';
	  EXCEPTION
        WHEN table_not_exists THEN NULL;
    END;
	
	BEGIN
		Execute Immediate 'ALTER TABLE G_CHAR_MNGMNT_PART_NUM_REL MODIFY PART_NUMBER VARCHAR2(50 CHAR) DEFAULT ''N/A'' NOT NULL';
      EXCEPTION
        WHEN table_not_exists THEN NULL;
		WHEN already_not_null THEN NULL;
        WHEN column_not_exists THEN NULL;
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
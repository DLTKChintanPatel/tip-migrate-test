/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/24/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Added table index for G_AGENT_LOG_HEADER and G_AUDIT tables
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
   
BEGIN
  filename := 'o211124j';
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
      execute immediate 'CREATE INDEX G_AGENT_LOG_HEADER001 ON G_AGENT_LOG_HEADER (SERVICE_TYPE, PROCESS_TYPE, AGENT_TYPE, BUSINESS_UNIT)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
      WHEN table_not_exists THEN
      NULL;
    END;
	
	BEGIN
      execute immediate 'CREATE INDEX G_AUDIT002 ON G_AUDIT (LOGINID, SERVER_NAME, BUSINESS_UNIT)';
    EXCEPTION
      WHEN object_exists THEN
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
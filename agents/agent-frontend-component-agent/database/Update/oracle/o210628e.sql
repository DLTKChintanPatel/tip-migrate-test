/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Selva
       date: 06/28/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: Update RSK_TYPE_CA_TYPE_REL Table
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o210628e';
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
		 Execute Immediate 'ALTER TABLE RSK_TYPE_CA_TYPE_REL ADD RISK_IMPACT VARCHAR2(20 CHAR) NOT NULL';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
	END;

	BEGIN
		 Execute Immediate 'ALTER TABLE RSK_TYPE_CA_TYPE_REL ADD REVISED_BY VARCHAR2(8 CHAR)';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
	END;

	BEGIN
		 Execute Immediate 'ALTER TABLE RSK_TYPE_CA_TYPE_REL ADD DATE_REVISED DATE';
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

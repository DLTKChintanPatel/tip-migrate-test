/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Selva
       date: 06/28/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: Update RSK_TYPE_RPT_TYPE_REL Table
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o210628f';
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
		Execute Immediate 'DROP INDEX RSK_TYPE_RPT_TYPE_REL001';
	EXCEPTION
	  	WHEN column_not_exists THEN
	  	NULL;
	END;

 	BEGIN
		Execute Immediate 'ALTER TABLE RSK_TYPE_RPT_TYPE_REL DROP COLUMN RSK_RPT_TYPE';
		EXCEPTION
		  WHEN column_not_exists THEN
			NULL;
	END;

	BEGIN
		 Execute Immediate 'ALTER TABLE RSK_TYPE_RPT_TYPE_REL ADD REPORT_SETUP_TYPE VARCHAR2(20 CHAR)  NOT NULL';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
	END;

	BEGIN
		 Execute Immediate 'ALTER TABLE RSK_TYPE_RPT_TYPE_REL ADD REVISED_BY VARCHAR2(8 CHAR)';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
	END;

	BEGIN
		 Execute Immediate 'ALTER TABLE RSK_TYPE_RPT_TYPE_REL ADD DATE_REVISED DATE';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
	END;


	BEGIN
	Execute Immediate
		'CREATE  UNIQUE INDEX RSK_TYPE_RPT_TYPE_REL001 ON RSK_TYPE_RPT_TYPE_REL (RSK_TYPE,REPORT_SETUP_TYPE, BUSINESS_UNIT)';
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

/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
   mods by: Asik Gazi
   date: 03/19/2026
   versions: 10.20
   issue: 2385423
   desc: Hotfix - ensure REQUIRE_REF_DESIG column exists in NC_TYPE and NC_TYPE_HIST.
         o260225a.sql was registered in SQL_UPDATE but the DDL did not execute on
         the target server. This script re-applies the same DDL idempotently.
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o260319a';
  res := update_begin_step(filename, '10.20');
  if res = 1 then
    Begin
      dbms_output.put_line(concat('skipped ', filename));
      RETURN;
    End;
  Else
    Begin
	  dbms_output.put_line(concat('execute ', filename));
	  -- ----------------------------------------------------------------------
	  --		Put all SQL statements here
	  -- ----------------------------------------------------------------------

      -- NC_TYPE --
      BEGIN
		EXECUTE IMMEDIATE 'ALTER TABLE NC_TYPE ADD (REQUIRE_REF_DESIG VARCHAR2(1) DEFAULT ''F'' NOT NULL)';
		dbms_output.put_line('Column REQUIRE_REF_DESIG added to NC_TYPE');
		EXCEPTION
			WHEN column_exists THEN
				dbms_output.put_line('Column REQUIRE_REF_DESIG already exists in NC_TYPE');
	  END;

      -- NC_TYPE_HIST --
      BEGIN
		EXECUTE IMMEDIATE 'ALTER TABLE NC_TYPE_HIST ADD (REQUIRE_REF_DESIG VARCHAR2(1) DEFAULT ''F'' NOT NULL)';
		dbms_output.put_line('Column REQUIRE_REF_DESIG added to NC_TYPE_HIST');
		EXCEPTION
			WHEN column_exists THEN
				dbms_output.put_line('Column REQUIRE_REF_DESIG already exists in NC_TYPE_HIST');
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

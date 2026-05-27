/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2026
   mods by: Milind Ghawale
   date: 02/26/2026
   versions: 10.20
   issue: 2690104
   desc: Empty marker file. Triggers the MBU -> CBU NcType migration in DBUpdater
         AFTER o260225a has added REQUIRE_REF_DESIG to NC_TYPE / NC_TYPE_HIST.
         Re-sequences the migration originally triggered by o250318a so it runs
         once the NcType entity model's schema prerequisites are in place.
         All migration logic lives in NcTypeUtil; this file intentionally has no DDL/DML.
*/


DECLARE
  filename varchar(10);
  res NUMBER;

BEGIN
  filename := 'o260226a';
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
	  --			Put all SQL statements here
	  -- ----------------------------------------------------------------------

    -- Empty marker file. MBU -> CBU NcType migration runs from DBUpdater code base.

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

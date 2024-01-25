/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 02/04/2022
   versions: 10.0.0.17
      issue: TWJ-6313
       desc: Populate AM_PGRP_TO_CRIT_HIST table from AM_PGRP_TO_CRIT table
*/


DECLARE
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
--   already_not_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
--   PRAGMA EXCEPTION_INIT(already_not_null, -1442);
BEGIN
  filename := 'o220204b';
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

      -- Create Hist record for operation records which donot have any hist record for its' latest revision

      INSERT INTO AM_PGRP_TO_CRIT_HIST (PART_GROUP, CRIT_CODE, CRIT_CODE_ORDER, BUSINESS_UNIT, ORIG_BUSINESS_UNIT, R_STATUS, WHO_MODIFIED, DATE_MODIFIED)
	  SELECT apc.PART_GROUP, apc.CRIT_CODE, apc.CRIT_CODE_ORDER, apc.BUSINESS_UNIT, apc.ORIG_BUSINESS_UNIT, apc.R_STATUS, apc.WHO_MODIFIED, apc.DATE_MODIFIED
      FROM AM_PGRP_TO_CRIT apc
	  LEFT JOIN AM_PGRP_TO_CRIT_HIST apch
		  ON apc.PART_GROUP = apch.PART_GROUP
		  AND apc.CRIT_CODE = apch.CRIT_CODE
		  AND apc.BUSINESS_UNIT = apch.BUSINESS_UNIT
		  AND apc.R_STATUS = apch.R_STATUS
	  WHERE apch.PART_GROUP IS NULL;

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
/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/06/2021
   versions: WEB
      issue: TWJ-5802
       desc: Drop RSK_TYPE.SPECIFIED_RPN, RSK_TYPE_HIST.SPECIFIED_RPN and AC_IDS_BUM_AUDIT_EXT.RSK_ACCESS
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o211206c';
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
		Execute Immediate 'ALTER TABLE RSK_TYPE DROP COLUMN SPECIFIED_RPN';
	  EXCEPTION
	    WHEN column_not_exists THEN
		  NULL;
	  END;
	  
	   BEGIN
		Execute Immediate 'ALTER TABLE RSK_TYPE_HIST DROP COLUMN SPECIFIED_RPN';
	  EXCEPTION
	    WHEN column_not_exists THEN
		  NULL;
	  END;
	  
	   BEGIN
		Execute Immediate 'ALTER TABLE AC_IDS_BUM_AUDIT_EXT DROP COLUMN RSK_ACCESS';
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

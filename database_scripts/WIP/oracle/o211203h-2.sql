/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/02/2021
   versions: WEB
      issue: TWJ-5850
       desc: Drop DM_TYPE_CODE from CM_ENG_CHNG_REQ_REL table
 New Fields: DM_STATUS
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  PRAGMA EXCEPTION_INIT(column_not_exists, -904)
BEGIN
  filename := 'o211203h-2';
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
		Execute Immediate 'ALTER TABLE CM_ENG_CHNG_REQ_REL DROP COLUMN DM_TYPE_CODE';
	  EXCEPTION
	    WHEN column_not_exists THEN
		  NULL;
	  END;
	  
	   BEGIN
		Execute Immediate 'ALTER TABLE CM_ENG_CHNG_REQ_REL_HIST DROP COLUMN DM_TYPE_CODE';
	  EXCEPTION
	    WHEN column_not_exists THEN
		  NULL;
	  END;
	  
	  
	  BEGIN
		Execute Immediate 'ALTER TABLE CM_ENG_CHNG_REQ_REL ADD DM_STATUS VARCHAR2(3 CHAR) NULL';
	  EXCEPTION
		WHEN column_exists THEN
		  NULL;
	  END;

      BEGIN
		Execute Immediate 'ALTER TABLE CM_ENG_CHNG_REQ_REL_HIST ADD DM_STATUS VARCHAR2(3 CHAR) NULL';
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

/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 11/24/2021
   versions: 10.0.0.16
      issue: TWJ-5802
       desc: Create index for tables Q_SAVED_QUERY_SEC_GRP_REL and RI_CUSTOM_DATA
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o211124i';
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
      execute immediate 'CREATE INDEX Q_SAVED_QUERY_SEC_GRP_REL001 on Q_SAVED_QUERY_SEC_GRP_REL (Q_SAVED_QUERY_ID, AC_SECURITY_GROUP_PK)';
    EXCEPTION
      WHEN object_exists THEN
      NULL;
    END;
	
	BEGIN
      execute immediate 'CREATE INDEX RI_CUSTOM_DATA001 on RI_CUSTOM_DATA (BUSINESS_UNIT, RISN, ELEMENT_ID, REVISION)';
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
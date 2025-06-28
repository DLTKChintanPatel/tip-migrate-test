/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 08/22/2024
   versions: 10.19
      issue: 2007931
       desc: Add INTEGRATE_SM_PART_STATUS_DM column in SR_SETUP and SR_SETUP_HIS tables.
*/


DECLARE
filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o240822a';
  res := update_begin_step(filename, '10.19');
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
        Execute Immediate
            'ALTER TABLE SR_SETUP ADD INTEGRATE_SM_PART_STATUS_DM VARCHAR2(1 CHAR) DEFAULT ''F''';
        EXCEPTION
            WHEN column_exists THEN
              NULL;
        END;

        BEGIN
        Execute Immediate
            'ALTER TABLE SR_SETUP_HIST ADD INTEGRATE_SM_PART_STATUS_DM VARCHAR2(1 CHAR) DEFAULT ''F''';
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
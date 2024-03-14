/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 10/10/2023
   versions: 10.17.1
      issue: 2019372
       desc: Setting index for CM_RECORD_HIST and CA_SUPREC_POP_HEADER_AUDIT table.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  table_not_exists EXCEPTION;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
BEGIN
  filename := 'o231010j';
  res := update_begin_step(filename, '10.17.1');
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
      
        -- CM_RECORD_HIST table
        BEGIN
            Execute Immediate 'CREATE INDEX CM_RECORD_HIST001 ON CM_RECORD_HIST (CMSN, REVISION, BUSINESS_UNIT)';
        EXCEPTION
            WHEN object_exists THEN
            NULL;
        END;

        -- CA_SUPREC_POP_HEADER_AUDIT table
        BEGIN
            Execute Immediate 'CREATE unique INDEX CA_SUPREC_POP_HEADER_AUDIT1 ON CA_SUPREC_POP_HEADER_AUDIT (CASN, CA_LETTER, REVISION, BUSINESS_UNIT)';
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

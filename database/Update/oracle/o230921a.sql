/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 09/21/2023
   versions: 10.17.1
      issue: 2009764
       desc: DROP SFE_CLOCK002 index from SFE_CLOCK and create it as non-unique index.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  object_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
  
BEGIN
  filename := 'o230921a';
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
	
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX SFE_CLOCK002';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;


        BEGIN
            Execute IMMEDIATE 'CREATE INDEX SFE_CLOCK002 ON SFE_CLOCK (BUSINESS_UNIT, LOGINID)';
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
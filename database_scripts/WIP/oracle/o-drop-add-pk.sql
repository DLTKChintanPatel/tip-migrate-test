/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 
   versions: 10.18
      issue: 
       desc: 
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  object_not_exists EXCEPTION;
  nonexistent_constraint EXCEPTION;
  primary_key_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
  PRAGMA EXCEPTION_INIT(nonexistent_constraint, -2443);
  PRAGMA EXCEPTION_INIT(primary_key_exist, -2260);
  
BEGIN
  filename := 'ohab-pk-1';
  res := update_begin_step(filename, '10.18');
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
		Execute Immediate 'Alter Table AC_EXPORT_LICENSE Drop Constraint AC_EXPORT_LICENSE_PK';
		EXCEPTION
		WHEN nonexistent_constraint THEN
			NULL;
		END;
	
		BEGIN
		Execute IMMEDIATE 'DROP INDEX AC_EXPORT_LICENSE_PK';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
	
		BEGIN
        Execute Immediate 
            'Alter Table AC_EXPORT_LICENSE Add Constraint AC_EXPORT_LICENSE_PK Primary Key (AC_EXPORT_LICENSE_PK)';
        EXCEPTION
        WHEN primary_key_exist THEN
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
/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 01/02/2023
   versions: 10.17.1
      issue: 2059645
      desc: Create a Non-clustered Primary Key for Q_JOIN table
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_not_exists EXCEPTION;
  nonexistent_constraint EXCEPTION;
  primary_key_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
  PRAGMA EXCEPTION_INIT(nonexistent_constraint, -2443);
  PRAGMA EXCEPTION_INIT(primary_key_exist, -2260);
BEGIN
  filename := 'o240102b';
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
		Execute Immediate 'Alter Table Q_JOIN Drop Constraint Q_JOIN_PK';
		EXCEPTION
		WHEN nonexistent_constraint THEN
			NULL;
		END;
	
		BEGIN
		Execute IMMEDIATE 'DROP INDEX Q_JOIN_IDX';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
	
		BEGIN
			Execute Immediate 
				'Alter Table Q_JOIN Add Constraint Q_JOIN_PK Primary Key (JOIN_TABLE, Q_TYPE, JOIN_TEXT)';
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
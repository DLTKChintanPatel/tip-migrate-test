/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2024
    mods by: Enosis
       date: 01/04/2024
   versions: 10.18
      issue: 2059645
      desc: Create a Non-clustered Primary Key for Q_JOIN table
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  cName varchar2(255 char);
  object_not_exists EXCEPTION;
  nonexistent_constraint EXCEPTION;
  primary_key_exist EXCEPTION;
  no_data_found EXCEPTION;
  constraint_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
  PRAGMA EXCEPTION_INIT(nonexistent_constraint, -2443);
  PRAGMA EXCEPTION_INIT(primary_key_exist, -2260);
  PRAGMA EXCEPTION_INIT(no_data_found, 100);
  PRAGMA EXCEPTION_INIT(constraint_not_exists, -2443);
 
  CURSOR c_constraints IS
	SELECT constraint_name FROM user_constraints WHERE table_name = 'Q_JOIN' AND constraint_type IN ('P', 'U');

BEGIN
  filename := 'o240104a';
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
		    FOR r_constraint IN c_constraints LOOP
			    BEGIN
				   cName := r_constraint.constraint_name;
				   EXECUTE IMMEDIATE 'ALTER TABLE Q_JOIN DROP CONSTRAINT ' || cName;
				EXCEPTION
					WHEN no_data_found THEN NULL;
					WHEN constraint_not_exists THEN NULL;
                END;
             END LOOP;
         END;
	
	BEGIN
		Execute IMMEDIATE 'DROP INDEX Q_JOIN_IDX';
	EXCEPTION
		WHEN object_not_exists THEN NULL;
	END;

    BEGIN
    	Execute IMMEDIATE 'DROP INDEX Q_JOIN_PK';
    EXCEPTION
    	WHEN object_not_exists THEN NULL;
	END;
	
	BEGIN
		Execute Immediate 'Alter Table Q_JOIN Add Constraint Q_JOIN_PK Primary Key (JOIN_TABLE, Q_TYPE, JOIN_TEXT)';
	EXCEPTION
		WHEN primary_key_exist THEN NULL;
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
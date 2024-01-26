/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 09/03/2021
   versions: 10.0.0.16
      issue: TWJ-4543
       desc: Added primary key constraint in G_BUSINESS_UNIT_EXT table
*/



DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt INTEGER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  table_does_not_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_does_not_exist, -942);
  v_pk_exists number := 0;
BEGIN
  filename := 'o210903a';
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
	       
			SELECT count(*) into v_pk_exists FROM all_constraints 
			  WHERE upper(table_name) = 'G_BUSINESS_UNIT_EXT' 
			  AND CONSTRAINT_TYPE = 'P'
			  AND OWNER = (
			  	select sys_context( 'userenv', 'current_schema' ) from dual
			  );
			if (v_pk_exists = 0) then
				Execute Immediate 'ALTER TABLE G_BUSINESS_UNIT_EXT ADD CONSTRAINT G_BUSINESS_UNIT_EXT_PK PRIMARY KEY (G_BUSINESS_UNIT_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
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
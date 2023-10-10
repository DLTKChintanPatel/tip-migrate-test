/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Chintan
       date: 10/10/2023
   versions: 10.17.1
      issue: 2019372
       desc: Added Foriegn key in G_MOTD_EXT table and added primary key in Q_JOIN table.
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
  v_fk_exists number := 0;
BEGIN
  filename := 'o231010m';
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
	       
			SELECT count(*) into v_pk_exists FROM all_constraints 
			  WHERE upper(table_name) = 'G_MOTD_EXT' 
			  AND CONSTRAINT_TYPE = 'R'
			  AND OWNER = (
			  	select sys_context( 'userenv', 'current_schema' ) from dual
			  );
			if (v_pk_exists = 0) then
				Execute Immediate 'ALTER TABLE G_MOTD_EXT ADD CONSTRAINT FK_G_MOTD_EXT FOREIGN KEY (G_MOTD_PK) REFERENCES G_MOTD(G_MOTD_PK)';
	   		end if;
			EXCEPTION
			WHEN table_does_not_exist THEN
				NULL;
			
	   END;
	   
	   	   BEGIN
	       
			SELECT count(*) into v_fk_exists FROM all_constraints 
			  WHERE upper(table_name) = 'Q_JOIN' 
			  AND CONSTRAINT_TYPE = 'P'
			  AND OWNER = (
			  	select sys_context( 'userenv', 'current_schema' ) from dual
			  );
			if (v_fk_exists = 0) then
				Execute Immediate 'ALTER TABLE Q_JOIN ADD CONSTRAINT Q_JOIN_PK PRIMARY KEY (JOIN_TABLE, Q_TYPE, JOIN_TEXT)';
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
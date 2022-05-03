/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 04/01/2022
   versions: 10.0.0.17
      issue: TWJ-7625
       desc: Add new Q_FIELD and Q_TYPE_FIELDS for project description in ca and nc process
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
BEGIN
  filename := 'o220401c';
  res := update_begin_step(filename, '10.0.0.17');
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
		
		select count(1) INTO cnt from q_field where id = 1340;
		IF cnt < 1 THEN
		BEGIN
			INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
			VALUES (1340, 'PROJECT_DESCRIPTION', 'CA_INFO_GROUP', 'text', 'G_PROJECT.PROJECT_DESC', 'F');
		End;
	    END IF;
	    
		
		select count(1) INTO cnt from q_type_fields where q_type = 'CA' and q_field_id = 1340;
		IF cnt < 1 THEN
		BEGIN
			INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER  )
			VALUES ('CA', 1340, 34);
		End;
	    END IF;
		
		select count(1) INTO cnt from q_field where id = 1341;
		IF cnt < 1 THEN
		BEGIN
			INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
			VALUES (1341, 'PROJECT_DESCRIPTION', 'NC_INFO_GROUP', 'text', 'G_PROJECT.PROJECT_DESC', 'F');
		End;
	    END IF;
		
		select count(1) INTO cnt from q_type_fields where q_type = 'NC' and q_field_id = 1341;
		IF cnt < 1 THEN
		BEGIN
			INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER  )
			VALUES ('NC', 1341, 43); 
		End;
	    END IF;
	  
	
	  	  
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
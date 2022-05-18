/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 06/xx/2022
   versions: 10.0.0.17
      issue: TWJ-7728
       desc: Add new Q_FIELD and Q_TYPE_FIELDS for project description in APQ, AM
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt NUMBER;
  projectOrder NUMBER;
BEGIN
  filename := 'o2206xxb';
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
		
		-- Start Updating for APQ Process --

    SELECT COUNT(1) INTO cnt from q_field where id = 1342;
    IF cnt < 1 THEN
		BEGIN
			INSERT INTO Q_FIELD (ID, DISPLAY_KEY , GROUPING_KEY , Q_OP_GROUP_NAME , DB_FIELD , FORCE_UPPER )
			VALUES (1342, 'PROJECT_DESCRIPTION', 'APQ_INFO_GROUP', 'text', 'G_PROJECT.PROJECT_DESC', 'F');
		End;
	END IF;

    SELECT COUNT(1) INTO cnt from q_type_fields where q_type = 'APQ' and q_field_id = 1342;
    IF cnt < 1 THEN
		BEGIN
			SELECT qtf.Q_ORDER INTO projectOrder 
				FROM Q_TYPE_FIELDS qtf inner join Q_FIELD qf 
				ON qtf.Q_FIELD_ID = qf.ID 
				WHERE qf.DISPLAY_KEY = 'PROJECT' AND qf.GROUPING_KEY = 'APQ_INFO_GROUP';
			INSERT INTO Q_TYPE_FIELDS (Q_TYPE , Q_FIELD_ID , Q_ORDER)
			VALUES ('APQ', 1342, projectOrder + 1);
		End;
	END IF;
	
	-- End Updating for APQ Process --
	
	
	-- Start Updating for AM Process --
	  
	
	  	  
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
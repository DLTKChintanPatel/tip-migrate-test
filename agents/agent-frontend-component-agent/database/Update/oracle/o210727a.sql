/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 07/27/2021
   versions: 10.0.0.16
      issue: TWJ-832
       desc: Add missed Operation Groups for query builder for FME module
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o210727a';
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

        -- Enter new op groups in Q_OP_GROUP

        BEGIN
            INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('oneToTen', NULL);
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;
        
        BEGIN
            INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('aToD', NULL);
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;
        
        BEGIN
            INSERT INTO Q_OP_GROUP (NAME, QUERY) VALUES ('scheduleStatus', NULL);
        EXCEPTION
			WHEN DUP_VAL_ON_INDEX THEN
			  NULL;
        End;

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

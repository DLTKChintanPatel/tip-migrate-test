/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-20234
   date: 10/02/2024
   versions: 10.19
   issue: 2211682
   desc: Add columns CHANGE_COMMENTS_MTSN and ATTACH_GRP_CHANGE_COMMENTS in G_WORK_ORDERS and G_WORK_ORDERS_AUDIT table.
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o241002a-in-dev';
  res := update_begin_step(filename, '10.19');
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
        Execute Immediate 'ALTER TABLE G_WORK_ORDERS ADD CHANGE_COMMENTS_MTSN NUMBER(10, 0)';
        EXCEPTION
        WHEN column_exists THEN
            NULL;
        END;

        BEGIN
        Execute Immediate 'ALTER TABLE G_WORK_ORDERS ADD ATTACH_GRP_CHANGE_COMMENTS NUMBER(10, 0)';
        EXCEPTION
        WHEN column_exists THEN
            NULL;
        END;

        BEGIN
        Execute Immediate 'ALTER TABLE G_WORK_ORDERS_AUDIT ADD CHANGE_COMMENTS_MTSN NUMBER(10, 0)';
        EXCEPTION
        WHEN column_exists THEN
            NULL;
        END;

        BEGIN
        Execute Immediate 'ALTER TABLE G_WORK_ORDERS_AUDIT ADD ATTACH_GRP_CHANGE_COMMENTS NUMBER(10, 0)';
        EXCEPTION
        WHEN column_exists THEN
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

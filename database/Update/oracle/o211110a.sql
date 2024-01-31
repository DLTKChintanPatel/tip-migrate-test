/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: tab
       date: 11/10/2021
   versions: 10.0.0.16
      issue: TWJ-4719
       desc: Change NUMBER(10,0) to NUMBER(14,4) for a range of Fleet Management-related columns
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o211110a';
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
        Execute Immediate
        'ALTER TABLE SN_LOG_EVENT_SUMMARY MODIFY CURRENT_INTERVAL_HOURS NUMBER(14,4)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
        WHEN column_not_exists THEN
          NULL;
      END;
	
      BEGIN
        Execute Immediate
        'ALTER TABLE SN_LOG_EVENT_SUMMARY MODIFY TOTAL_INTERVAL_HOURS NUMBER(14,4)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
        WHEN column_not_exists THEN
          NULL;
      END;
	
      BEGIN
        Execute Immediate
        'ALTER TABLE SN_LOG_EVENT_SUMMARY MODIFY CURRENT_INTERVAL_USE NUMBER(14,4)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
        WHEN column_not_exists THEN
          NULL;
      END;
	
      BEGIN
        Execute Immediate
        'ALTER TABLE SN_LOG_EVENT_SUMMARY MODIFY TOTAL_INTERVAL_USE NUMBER(14,4)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
        WHEN column_not_exists THEN
          NULL;
      END;
      
      BEGIN
        Execute Immediate
        'ALTER TABLE SN_LOG_EVENT_SUMMARY_HIST MODIFY CURRENT_INTERVAL_HOURS NUMBER(14,4)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
        WHEN column_not_exists THEN
          NULL;
      END;
	
      BEGIN
        Execute Immediate
        'ALTER TABLE SN_LOG_EVENT_SUMMARY_HIST MODIFY TOTAL_INTERVAL_HOURS NUMBER(14,4)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
        WHEN column_not_exists THEN
          NULL;
      END;
	
      BEGIN
        Execute Immediate
        'ALTER TABLE SN_LOG_EVENT_SUMMARY_HIST MODIFY CURRENT_INTERVAL_USE NUMBER(14,4)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
        WHEN column_not_exists THEN
          NULL;
      END;
	
      BEGIN
        Execute Immediate
        'ALTER TABLE SN_LOG_EVENT_SUMMARY_HIST MODIFY TOTAL_INTERVAL_USE NUMBER(14,4)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
        WHEN column_not_exists THEN
          NULL;
      END;
	
      BEGIN
        Execute Immediate
        'ALTER TABLE SN_LOG_EVENT MODIFY INTERVAL_ITEM_HOURS NUMBER(14,4)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
        WHEN column_not_exists THEN
          NULL;
      END;
      
      BEGIN
        Execute Immediate
        'ALTER TABLE SN_LOG_EVENT_HIST MODIFY INTERVAL_ITEM_HOURS NUMBER(14,4)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
        WHEN column_not_exists THEN
          NULL;
      END;
	
      BEGIN
        Execute Immediate
        'ALTER TABLE G_ITEM_MASTER_REL_SEGMENT MODIFY INTERVAL_HOURS NUMBER(14,4)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
        WHEN column_not_exists THEN
          NULL;
      END;
	
      BEGIN
        Execute Immediate
        'ALTER TABLE G_ITEM_MASTER_REL_SEGMENT MODIFY INTERVAL_HOURS_WARN NUMBER(14,4)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
        WHEN column_not_exists THEN
          NULL;
      END;
	
      BEGIN
        Execute Immediate
        'ALTER TABLE G_ITEM_MASTER_REL_SEGMENT MODIFY LIFE_LIMIT_HOURS NUMBER(14,4)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
        WHEN column_not_exists THEN
          NULL;
      END;
	
      BEGIN
        Execute Immediate
        'ALTER TABLE G_ITEM_MASTER_REL_SEGMENT MODIFY LIFE_HOURS_WARN NUMBER(14,4)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
        WHEN column_not_exists THEN
          NULL;
      END;
	
      BEGIN
        Execute Immediate
        'ALTER TABLE G_ITEM_MASTER_REL_SEGMENT MODIFY INTERVAL_USE NUMBER(14,4)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
        WHEN column_not_exists THEN
          NULL;
      END;
	
      BEGIN
        Execute Immediate
        'ALTER TABLE G_ITEM_MASTER_REL_SEGMENT MODIFY INTERVAL_USE_WARN NUMBER(14,4)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
        WHEN column_not_exists THEN
          NULL;
      END;
	
      BEGIN
        Execute Immediate
        'ALTER TABLE G_ITEM_MASTER_REL_SEGMENT MODIFY LIFE_LIMIT_USE NUMBER(14,4)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
        WHEN column_not_exists THEN
          NULL;
      END;
	
      BEGIN
        Execute Immediate
        'ALTER TABLE G_ITEM_MASTER_REL_SEGMENT MODIFY LIFE_USE_WARN NUMBER(14,4)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
        WHEN column_not_exists THEN
          NULL;
      END;
	
      BEGIN
        Execute Immediate
        'ALTER TABLE G_ITEM_MASTER_REL_SEGMENT MODIFY LIFE_USE NUMBER(14,4)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
        WHEN column_not_exists THEN
          NULL;
      END;
	
      BEGIN
        Execute Immediate
        'ALTER TABLE G_ITEM_MASTER_INT_CONTROL MODIFY INTERVAL NUMBER(14,4)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
        WHEN column_not_exists THEN
          NULL;
      END;
	
      BEGIN
        Execute Immediate
        'ALTER TABLE G_ITEM_MASTER_INT_CONTROL MODIFY WARN_AT NUMBER(14,4)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
        WHEN column_not_exists THEN
          NULL;
      END;
	
      BEGIN
        Execute Immediate
        'ALTER TABLE G_ITEM_MASTER_INT_CONTROL MODIFY LIFE_LIMIT NUMBER(14,4)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
        WHEN column_not_exists THEN
          NULL;
      END;
	
      BEGIN
        Execute Immediate
        'ALTER TABLE G_ITEM_MASTER_INT_CONTROL MODIFY LIFE_LIMIT_WARN_AT NUMBER(14,4)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
        WHEN column_not_exists THEN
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
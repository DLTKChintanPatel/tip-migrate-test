/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 12/20/2022
   versions: 10.0.0.17
      issue: TWJ-8732
       desc: Modify default values for columns of a few tables.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  column_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o221220c';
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
      --            Put all SQL statements here
      -- ----------------------------------------------------------------------

         BEGIN        
         execute immediate 'ALTER TABLE G_CHAR_MANAGEMENT MODIFY PERCENT_QTY DEFAULT 100';
        
         execute immediate 'ALTER TABLE G_CHAR_MANAGEMENT_HIST MODIFY PERCENT_QTY DEFAULT 100';
        
         execute immediate 'ALTER TABLE G_MANUFACTURING_PLAN MODIFY ROUTE_NUMBER DEFAULT 1';
        
         execute immediate 'ALTER TABLE G_MANUFACTURING_PLAN_AUDIT MODIFY ROUTE_NUMBER DEFAULT 1';
        
         execute immediate 'ALTER TABLE G_WORK_ORDERS MODIFY ROUTE_NUMBER DEFAULT 1';
        
         execute immediate 'ALTER TABLE G_WORK_ORDERS_AUDIT MODIFY ROUTE_NUMBER DEFAULT 1';
        
         execute immediate 'ALTER TABLE G_ROUTE_CODE MODIFY ROUTE_NUMBER DEFAULT 1';
        
         execute immediate 'ALTER TABLE G_ROUTE_CODE MODIFY ROUTING_SEQUENCE_ID DEFAULT 0';
        
         execute immediate 'ALTER TABLE IP_CRITERIA MODIFY PERCENT_QTY DEFAULT 100';
        
         execute immediate 'ALTER TABLE RI_CRITERIA MODIFY PERCENT_QTY DEFAULT 100';
        
         execute immediate 'ALTER TABLE RI_PO_LINE_ITEM MODIFY RELEASE_NUM DEFAULT 0';
        
         execute immediate 'ALTER TABLE G_WORK_ORDERS MODIFY WORK_ORDER_NOTE_MTSN DEFAULT 0';
        EXCEPTION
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
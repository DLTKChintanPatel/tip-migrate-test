/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: mwi
       date: 03/12/2020
   versions: 
      issue: 
       desc: Populate null work order revisions
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o190312b';
  res := update_begin_step(filename, '10.0.0.11');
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
	  Execute Immediate 
	  'update g_work_orders set work_order_revision = (select nvl(max(work_order_revision), 1) 
	  from g_work_orders_audit 
	  where g_work_orders.work_order = g_work_orders_audit.work_order
      and g_work_orders.business_unit = g_work_orders_audit.business_unit
	  and g_work_orders.work_order_revision is null)
	  where work_order_revision is null';  

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;
	  
    end;
  End If;	 
END;
/
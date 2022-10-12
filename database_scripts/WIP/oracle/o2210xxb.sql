/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis Solutions
       date: 10/xx/2022
   versions: 10.0.0.17
      issue: TWJ-8168
       desc: Change CLS status to CMP for existing Work Orders.
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	column_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o2210xxb';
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
		
		Execute Immediate
		' UPDATE G_WORK_ORDERS SET WORK_ORDER_STATUS = ''CMP'' WHERE WORK_ORDER_STATUS = ''CLS'' ';
		
		Execute Immediate
		' UPDATE G_WORK_ORDERS_AUDIT SET WORK_ORDER_STATUS = ''CMP'' WHERE WORK_ORDER_STATUS = ''CLS'' ';
		
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
	  update_end_step(filename);
      COMMIT;
	  
    END;
  End If;	 
END;
/
Exit;
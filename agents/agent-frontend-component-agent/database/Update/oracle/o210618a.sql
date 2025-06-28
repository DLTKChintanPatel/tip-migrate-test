/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: TIP Engg.
   date: 06/18/2021
   versions: 10.0.0.16
   issue: TWJ-2007
   desc: Set Work Order Nullable in STG_REPAIR ORDER table
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_alrady_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_alrady_null, -1451);
  
BEGIN
  filename := 'o210618a';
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
		'ALTER TABLE STG_REPAIR_ORDER MODIFY WORK_ORDER NULL';
	EXCEPTION
      WHEN column_alrady_null THEN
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
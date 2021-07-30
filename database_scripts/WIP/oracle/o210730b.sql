/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: ENOSIS.
   date: 07/30/2021
   versions: 10.0.0.16
   issue: TWJ-3411
   desc: Make nullable STG_WORK_ORDER_OPERATION_STEPS.OPERATION_STATUS, STG_BOM_UPPER.WORK_ORDER, STG_WORK_ORDER_CUSTOMER.WORK_ORDER
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  allready_null EXCEPTION;
  PRAGMA EXCEPTION_INIT(allready_null, -1451);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
  
BEGIN
  filename := 'o210730b';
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
		Execute Immediate 'ALTER TABLE STG_WORK_ORDER_OPERATION_STEPS MODIFY OPERATION_STATUS VARCHAR2(10 CHAR) NULL';
      EXCEPTION
        WHEN allready_null THEN
          NULL;
    END;
	 
    BEGIN
		Execute Immediate 'ALTER TABLE STG_BOM_UPPER MODIFY WORK_ORDER VARCHAR2(50 CHAR) NULL';
      EXCEPTION
        WHEN allready_null THEN
          NULL;
    END;
	
	BEGIN
		Execute Immediate 'ALTER TABLE STG_WORK_ORDER_CUSTOMER MODIFY WORK_ORDER VARCHAR2(240 CHAR) NULL';
      EXCEPTION
        WHEN allready_null THEN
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
/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 02/14/2020
   versions: 10.0.0.10
      issue: 39428
       desc: Modified STG_REPAIR_ORDER and STG_WORK_CENTER table fields
*/
DECLARE 
  filename varchar(10);
  res NUMBER;
BEGIN
  filename := 'o200214h';
  res := update_begin_step(filename, '10.0.0.10');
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
		execute immediate 
		'ALTER TABLE STG_REPAIR_ORDER MODIFY TRANS_TYPE VARCHAR2(1 CHAR) DEFAULT ''A''';
		execute immediate 
		'ALTER TABLE STG_REPAIR_ORDER MODIFY HOST_MRP_TYPE VARCHAR2(20 CHAR) DEFAULT ''TIPQA'' NOT NULL';
		execute immediate 
		'UPDATE STG_REPAIR_ORDER SET HOST_LAST_IMPORT_DATE = SYSDATE';
		execute immediate 
		'ALTER TABLE STG_REPAIR_ORDER MODIFY HOST_LAST_IMPORT_DATE DATE DEFAULT SYSDATE NOT NULL';

		execute immediate 
		'ALTER TABLE STG_WORK_CENTER MODIFY TRANS_TYPE DEFAULT ''A''';
		execute immediate 
		'ALTER TABLE STG_WORK_CENTER MODIFY R_STATUS DEFAULT ''A''';
		execute immediate 
		'UPDATE STG_WORK_CENTER SET HOST_LAST_IMPORT_DATE = SYSDATE';
		execute immediate 
		'ALTER TABLE STG_WORK_CENTER MODIFY HOST_LAST_IMPORT_DATE DATE DEFAULT SYSDATE NOT NULL';

	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
      commit;
	  
    end;
  End If;	 
END;
/


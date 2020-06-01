/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Enosis
       date: 06/01/2020
    versions: 10.0.0.13
      issue: TQ-2387
       desc: Modifying unique index of G_WAREHOUSE_ITEM_REL table
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  cnt INTEGER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  table_does_not_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_does_not_exist, -942);
BEGIN
  filename := 'o200601a';
  res := update_begin_step(filename, '10.0.0.13');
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
      Execute Immediate 'ALTER TABLE G_WAREHOUSE_TO_ITEM_REL ADD HOST_ORGANIZATION VARCHAR2(10 CHAR)';
    EXCEPTION
      WHEN column_exists THEN
        NULL;
    END;
   
   BEGIN
		BEGIN
			cnt :=0;
			SELECT COUNT(*) INTO CNT FROM USER_CONSTRAINTS WHERE CONSTRAINT_NAME='G_WAREHOUSE_TO_ITEM_REL_PK';
			IF cnt > 0 THEN
				Execute Immediate 'ALTER TABLE G_WAREHOUSE_TO_ITEM_REL DROP CONSTRAINT G_WAREHOUSE_TO_ITEM_REL_PK';
			END If;
		END;
   		Execute Immediate 'CREATE UNIQUE INDEX G_WAREHOUSE_TO_ITEM_REL_PK ON G_WAREHOUSE_TO_ITEM_REL (BUSINESS_UNIT, WAREHOUSE, PART_NUMBER, HOST_ORGANIZATION)';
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
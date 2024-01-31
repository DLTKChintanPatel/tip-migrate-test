/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 11/18/2021
   versions: 10.0.0.16
      issue: TWJ-2348
       desc: Added SHOP_FLOOR_HEADER_MTSN, SHOP_FLOOR_HEADER_ATTACH_GRP, SHOP_FLOOR_HEADER_ENABLE fields to G_MANUFACTURING_PLAN and G_MANUFACTURING_PLAN_AUDIT
 New Fields: SHOP_FLOOR_HEADER_MTSN
             SHOP_FLOOR_HEADER_ATTACH_GRP
             SHOP_FLOOR_HEADER_ENABLE
*/

DECLARE
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o211118a';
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
		Execute Immediate 'ALTER TABLE G_MANUFACTURING_PLAN ADD SHOP_FLOOR_HEADER_MTSN NUMBER(10, 0)';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	   BEGIN
		Execute Immediate 'ALTER TABLE G_MANUFACTURING_PLAN_AUDIT ADD SHOP_FLOOR_HEADER_MTSN NUMBER(10, 0)';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;


      BEGIN
		Execute Immediate 'ALTER TABLE G_MANUFACTURING_PLAN ADD SHOP_FLOOR_HEADER_ATTACH_GRP NUMBER(10, 0) DEFAULT 0 NOT NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	   BEGIN
		Execute Immediate 'ALTER TABLE G_MANUFACTURING_PLAN_AUDIT ADD SHOP_FLOOR_HEADER_ATTACH_GRP NUMBER(10, 0) DEFAULT 0 NOT NULL';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;


	  BEGIN
		Execute Immediate 'ALTER TABLE G_MANUFACTURING_PLAN ADD SHOP_FLOOR_HEADER_ENABLE VARCHAR2(1 CHAR)';
	  EXCEPTION
	    WHEN column_exists THEN
		  NULL;
	  END;
	  
	   BEGIN
		Execute Immediate 'ALTER TABLE G_MANUFACTURING_PLAN_AUDIT ADD SHOP_FLOOR_HEADER_ENABLE VARCHAR2(1 CHAR)';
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

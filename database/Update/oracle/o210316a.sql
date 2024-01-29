/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
   mods by: Enosis
   date: 12/03/2021
   versions: 10.0.0.16
   issue: TWJ-4317
   desc:  ADD Field UL_INVENTORY_ITEM_NUMBER,LL_INVENTORY_ITEM_NUMBER,LL_CONTAINER,
			LL_SHELF_LIFE_EXPIRATION,LL_SHELF_LIFE_WIP_EXPIRATION,LL_ISSUED_QUANTITY,LL_STEP_ORDER in the table STG_SN_CONFIG
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o210316a';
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
	      Execute Immediate 'alter table STG_SN_CONFIG add UL_INVENTORY_ITEM_NUMBER varchar2(60 char)';
	    EXCEPTION
	      WHEN column_exists THEN
	        NULL;
	    END;
		
		BEGIN
	      Execute Immediate 'alter table STG_SN_CONFIG add LL_INVENTORY_ITEM_NUMBER varchar2(60 char)';
	    EXCEPTION
	      WHEN column_exists THEN
	        NULL;
	    END;
		
		BEGIN
	      Execute Immediate 'alter table STG_SN_CONFIG add LL_CONTAINER varchar2(50 char)';
	    EXCEPTION
	      WHEN column_exists THEN
	        NULL;
	    END;
		
		BEGIN
	      Execute Immediate 'alter table STG_SN_CONFIG add LL_SHELF_LIFE_EXPIRATION date';
	    EXCEPTION
	      WHEN column_exists THEN
	        NULL;
	    END;
		
		BEGIN
	      Execute Immediate 'alter table STG_SN_CONFIG add LL_SHELF_LIFE_WIP_EXPIRATION date';
	    EXCEPTION
	      WHEN column_exists THEN
	        NULL;
	    END;
		
		BEGIN
	      Execute Immediate 'alter table STG_SN_CONFIG add LL_ISSUED_QUANTITY NUMBER(16,6)';
	    EXCEPTION
	      WHEN column_exists THEN
	        NULL;
	    END;
		
		BEGIN
	      Execute Immediate 'alter table STG_SN_CONFIG add LL_STEP_ORDER NUMBER(10,0)';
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
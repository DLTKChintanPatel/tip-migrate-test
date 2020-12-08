/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 05/09/2019
   versions: WEB
      issue: 
       desc: 
 New Fields: PLAN_NUMBER, PLAN_REVISION, ALTERNATE, PLAN_APPROVAL_STATUS, COMMON_OPERATION, APPROVAL_MTSN, ATTACH_GRP_APPR, PLANNING_APPROVAL_TYPE, MANUFACTURING_PLAN_REQUIRED 
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o190509e';
  res := update_begin_step(filename, '7.10.9');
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
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'PLANNING_APPROVAL_TYPE'
		  and upper(table_name) = 'G_ITEM_MASTER_EXT';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE G_ITEM_MASTER_EXT ADD PLANNING_APPROVAL_TYPE VARCHAR2(50 CHAR)';
	  end if;
	  
	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'MANUFACTURING_PLAN_REQUIRED'
		  and upper(table_name) = 'G_ITEM_MASTER_EXT';
	  
	  if (v_column_exists = 0) then
		  execute immediate 'ALTER TABLE G_ITEM_MASTER_EXT ADD MANUFACTURING_PLAN_REQUIRED VARCHAR2(1 CHAR)';
	  end if;
	  
	  BEGIN
		execute immediate
		'alter table G_WORK_ORDERS add PLAN_NUMBER number(10,0)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		execute immediate
		'alter table G_WORK_ORDERS add PLAN_REVISION number(10,0)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		execute immediate
		'alter table G_WORK_ORDERS add ALTERNATE varchar2(10 char)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		execute immediate
		'alter table G_WORK_ORDERS add PLAN_APPROVAL_STATUS varchar2(8 char) default ''APPROVED''';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		execute immediate
		'alter table G_ROUTE_CODE add PLAN_NUMBER number(10,0)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		execute immediate
		'alter table G_ROUTE_CODE add PLAN_REVISION number(10,0)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		execute immediate
		'alter table G_ROUTE_CODE add PLAN_APPROVAL_STATUS varchar2(8 char)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		execute immediate
		'alter table G_ROUTE_CODE add APPROVAL_MTSN number(10,0)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		execute immediate
		'alter table G_ROUTE_CODE add ATTACH_GRP_APPR number(10,0)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		execute immediate
		'alter table G_OPERATION_EXT add PLAN_NUMBER number(10,0)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		execute immediate
		'alter table G_OPERATION_EXT add PLAN_REVISION number(10,0)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		execute immediate
		'alter table G_OPERATION_EXT add COMMON_OPERATION varchar2(1 char)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		execute immediate
		'alter table G_OPERATION_EXT add PLAN_APPROVAL_STATUS varchar2(8 char)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		execute immediate
		'alter table G_OPERATION_EXT add G_OPERATION_PK number(10,0)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		execute immediate
		'alter table G_OPERATION_EXT add APPROVAL_MTSN number(10,0)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		execute immediate
		'alter table G_OPERATION_EXT add ATTACH_GRP_APPR number(10,0)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		execute immediate
		'alter table G_OPERATION_TO_SN_DEFECT add PLAN_NUMBER number(10,0)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		execute immediate
		'alter table G_OPERATION_TO_SN_DEFECT add PLAN_REVISION number(10,0)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		execute immediate
		'alter table G_OPERATION_TO_SKILL add PLAN_NUMBER number(10,0)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		execute immediate
		'alter table G_OPERATION_TO_SKILL add PLAN_REVISION number(10,0)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		execute immediate
		'alter table G_OPERATION add PLAN_NUMBER number(10,0)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		execute immediate
		'alter table G_OPERATION add PLAN_REVISION number(10,0)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		execute immediate
		'alter table G_ROUTE_OPERATION_STEPS add PLAN_NUMBER number(10,0)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		execute immediate
		'alter table G_ROUTE_OPERATION_STEPS add PLAN_REVISION number(10,0)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;

	  execute immediate
	  'ALTER TABLE G_OPERATION_EXT DROP CONSTRAINT G_OPERATION_EXT_PK';
	  
	  execute immediate
	  'drop index G_OPERATION_TO_SN_DEFECT001';
	  
	  execute immediate
	  'drop index G_OPERATION_TO_SKILL001';
	  
	  execute immediate
	  'drop index GOPERATION001';
	  
	  execute immediate
	  'drop index G_OPERATION_HIST001';
	  
	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	  
    end;
  End If;	 
END;
/

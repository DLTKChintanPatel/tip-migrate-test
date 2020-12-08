/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Riley
       date: 05/21/2019
   versions: 
      issue: 
       desc: Adding Date Revised and Revised By fields to GT code maintenance
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o190521b';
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
	  BEGIN
		Execute Immediate
		'ALTER TABLE GT_FED_SUPPLY_CLASS ADD REVISED_BY varchar2(8 char)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE GT_FED_SUPPLY_CLASS ADD DATE_REVISED date';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE GT_INDUSTRIAL_SEC_CLASS ADD REVISED_BY varchar2(8 char)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE GT_INDUSTRIAL_SEC_CLASS ADD DATE_REVISED date';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE GT_INTERVAL ADD REVISED_BY varchar2(8 char)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE GT_INTERVAL ADD DATE_REVISED date';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE GT_COMM_CODE ADD REVISED_BY varchar2(8 char)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE GT_COMM_CODE ADD DATE_REVISED date';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE GT_REPAIR_CD ADD REVISED_BY varchar2(8 char)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE GT_REPAIR_CD ADD DATE_REVISED date';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE GT_LOCATION ADD REVISED_BY varchar2(8 char)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE GT_LOCATION ADD DATE_REVISED date';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE GT_TOOL_CLASS ADD REVISED_BY varchar2(8 char)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE GT_TOOL_CLASS ADD DATE_REVISED date';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE GT_CATEGORY ADD REVISED_BY varchar2(8 char)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE GT_CATEGORY ADD DATE_REVISED date';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE GT_TOOL_LIMITATIONS ADD REVISED_BY varchar2(8 char)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE GT_TOOL_LIMITATIONS ADD DATE_REVISED date';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE GT_TOOL_CRITICALITY ADD REVISED_BY varchar2(8 char)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE GT_TOOL_CRITICALITY ADD DATE_REVISED date';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE GT_STATUS ADD REVISED_BY varchar2(8 char)';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
	  
	  BEGIN
		Execute Immediate
		'ALTER TABLE GT_STATUS ADD DATE_REVISED date';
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

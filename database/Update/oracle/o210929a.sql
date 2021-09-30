/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
   mods by: Enosis
   date: 09/29/2021
   versions: 10.0.0.16
   issue: TWJ-5820
   desc: Increase CM_TYPE column size to 4 in table 
		 CM_APPROVALS, CM_TYPE_CA_TYPE_REL, CM_TYPE_RPT_TYPE_REL, and CM_TYPE_TASK_PLAN_TMPLT
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
  
BEGIN
  filename := 'o210929a';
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
		Execute Immediate 'ALTER TABLE CM_APPROVALS MODIFY CM_TYPE VARCHAR2(4 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
    END;
	
	BEGIN
		Execute Immediate 'ALTER TABLE CM_TYPE_CA_TYPE_REL MODIFY CM_TYPE VARCHAR2(4 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
    END;
	
	BEGIN
		Execute Immediate 'ALTER TABLE CM_TYPE_RPT_TYPE_REL MODIFY CM_TYPE VARCHAR2(4 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
    END;
	
	BEGIN
		Execute Immediate 'ALTER TABLE CM_TYPE_TASK_PLAN_TMPLT MODIFY CM_TYPE VARCHAR2(4 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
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
/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 12/09/2022
   versions: 10.0.0.17
      issue: TWJ-7773
       desc: Change BOM_CONFIG_ID DataType in STG_BOM_UPPER and SN_BOM_UPPER tables.
 
*/


DECLARE 
  filename varchar(10);
  res NUMBER;
  table_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(table_not_exists, -942);
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
BEGIN
  filename := 'o220329b';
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
	  
      BEGIN
	    EXECUTE IMMEDIATE
			'ALTER TABLE STG_BOM_UPPER MODIFY BOM_CONFIG_ID VARCHAR2(20 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
        WHEN column_not_exists THEN
          NULL;
      END;
	
      BEGIN
	    EXECUTE IMMEDIATE
			'ALTER TABLE SN_BOM_UPPER MODIFY BOM_CONFIG_ID VARCHAR2(20 CHAR)';
      EXCEPTION
        WHEN table_not_exists THEN
          NULL;
        WHEN column_not_exists THEN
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
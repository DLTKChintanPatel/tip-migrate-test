/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: tab
       date: 11/16/2020
   versions: 10.0.0.15
      issue: TWJ-978
       desc: Update STG_BOM_LOWER, STG_SN_CONFIG, SN_BOM_LOWER, and SN_LOWER_LEVEL to include LL_SUPPLY_TYPE
*/

set serveroutput on;

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o201116a';
  res := update_begin_step(filename, '10.0.0.15');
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
        'ALTER TABLE STG_BOM_LOWER ADD LL_SUPPLY_TYPE VARCHAR2(80 CHAR) NULL';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
     
     BEGIN
        Execute Immediate
        'ALTER TABLE STG_SN_CONFIG ADD LL_SUPPLY_TYPE VARCHAR2(80 CHAR) NULL';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
     
     BEGIN
        Execute Immediate
        'ALTER TABLE SN_BOM_LOWER ADD LL_SUPPLY_TYPE VARCHAR2(80 CHAR) NULL';
      EXCEPTION
        WHEN column_exists THEN
          NULL;
      END;
     
     BEGIN
        Execute Immediate
        'ALTER TABLE SN_LOWER_LEVEL ADD LL_SUPPLY_TYPE VARCHAR2(80 CHAR) NULL';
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
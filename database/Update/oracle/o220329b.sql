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
  column_not_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_not_exists, -904);
  duplicate_column_name EXCEPTION;
  PRAGMA EXCEPTION_INIT(duplicate_column_name, -957);
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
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
        Execute Immediate 'ALTER TABLE STG_BOM_UPPER ADD BOM_CONFIG_ID_TEMP VARCHAR2(20 CHAR)';
        EXCEPTION
            WHEN column_exists THEN
              NULL;
        END;

        Execute Immediate 'UPDATE STG_BOM_UPPER SET BOM_CONFIG_ID_TEMP = TO_CHAR(BOM_CONFIG_ID)';

        BEGIN
        Execute Immediate 'ALTER TABLE STG_BOM_UPPER DROP COLUMN BOM_CONFIG_ID';
        EXCEPTION
              WHEN column_not_exists THEN
                NULL;
        END;

        BEGIN
        Execute Immediate 'ALTER TABLE STG_BOM_UPPER RENAME COLUMN BOM_CONFIG_ID_TEMP TO BOM_CONFIG_ID';
        EXCEPTION
                WHEN column_not_exists THEN
                  NULL;
        WHEN duplicate_column_name THEN
                  NULL;
        END;



        BEGIN
        Execute Immediate 'ALTER TABLE SN_BOM_UPPER ADD BOM_CONFIG_ID_TEMP VARCHAR2(20 CHAR)';
        EXCEPTION
                    WHEN column_exists THEN
                      NULL;
        END;
        
        Execute Immediate 'UPDATE SN_BOM_UPPER SET BOM_CONFIG_ID_TEMP = TO_CHAR(BOM_CONFIG_ID)';
        
        BEGIN
        Execute Immediate 'ALTER TABLE SN_BOM_UPPER DROP COLUMN BOM_CONFIG_ID';
        EXCEPTION
                      WHEN column_not_exists THEN
                        NULL;
        END;
        
        BEGIN
        Execute Immediate 'ALTER TABLE SN_BOM_UPPER RENAME COLUMN BOM_CONFIG_ID_TEMP TO BOM_CONFIG_ID';
        EXCEPTION
                        WHEN column_not_exists THEN
                          NULL;
        WHEN duplicate_column_name THEN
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
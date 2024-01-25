/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
    mods by: Enosis
       date: 09/14/2022
   versions: 10.0.0.17
      issue: TWJ-6083
       desc: Add column SHELF_LIFE_EXPIRATION_DATE to the IM_MATERIAL_ALLOCATION, 
			SHELF_LIFE_WIP_EXPIRATION_DATE to the IM_MATERIAL_ALLOCATION and TCM_TRANSACTION,
			and ALLOW_ALLOC_MATE_MASS_UPDATE to TCM_PWADMIN
			
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o220914b';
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
    Execute Immediate 'ALTER TABLE IM_MATERIAL_ALLOCATION ADD SHELF_LIFE_EXPIRATION_DATE date';
    EXCEPTION
    WHEN column_exists THEN
        NULL;
    END;
	
	BEGIN
    Execute Immediate 'ALTER TABLE IM_MATERIAL_ALLOCATION ADD SHELF_LIFE_WIP_EXPIRATION_DATE date';
    EXCEPTION
    WHEN column_exists THEN
        NULL;
    END;
	
	BEGIN
    Execute Immediate 'ALTER TABLE TCM_TRANSACTION ADD SHELF_LIFE_WIP_EXPIRATION_DATE date';
    EXCEPTION
    WHEN column_exists THEN
        NULL;
    END;
	
	BEGIN
    Execute Immediate 'ALTER TABLE TCM_PWADMIN ADD ALLOW_ALLOC_MATE_MASS_UPDATE VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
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
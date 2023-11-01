/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 10/11/2023
   versions: 10.17.1
      issue: 2019372
       desc: Validating index for G_ITEM_MASTER_REL_SEGMENT and G_WO_OP_STEP_SERIAL_REL table.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  object_not_exists EXCEPTION;
  column_list_indexed EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
  PRAGMA EXCEPTION_INIT(column_list_indexed, -1408);
BEGIN
  filename := 'o231011d';
  res := update_begin_step(filename, '10.17.1');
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
      
        -- G_ITEM_MASTER_REL_SEGMENT table
        BEGIN
            Execute Immediate
                'DROP INDEX G_ITEM_MASTER_REL_SEGMENT_PK001';
        EXCEPTION
            WHEN object_not_exists THEN
                NULL;
        END;

		BEGIN
			execute immediate 
                'CREATE UNIQUE INDEX G_ITEM_MASTER_REL_SEGMENT001 ON G_ITEM_MASTER_REL_SEGMENT (PART_NUMBER, BUSINESS_UNIT, ELEMENT_ID, ORIG_BUSINESS_UNIT)';
		EXCEPTION
		    WHEN object_exists THEN
			    NULL;
            WHEN column_list_indexed THEN
			    NULL;
		END;

        -- G_WO_OP_STEP_SERIAL_REL table
        BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX G_WO_OP_STEP_SERIAL_REL_PK ON G_WO_OP_STEP_SERIAL_REL (G_WO_OP_STEP_SERIAL_REL_PK)';
        EXCEPTION
            WHEN object_exists THEN
                NULL;
            WHEN column_list_indexed THEN
                NULL;
        END;

        BEGIN
		    Execute IMMEDIATE 'DROP INDEX G_WO_OP_STEP_SERIAL_REL001';
		EXCEPTION
            WHEN object_not_exists THEN
                NULL;
		END;

        BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX G_WO_OP_STEP_SERIAL_REL001 ON G_WO_OP_STEP_SERIAL_REL (OP_MIN_STEP_SN, G_SERIAL_ASSIGN_PK, BUSINESS_UNIT)';
        EXCEPTION
            WHEN object_exists THEN
                NULL;
            WHEN column_list_indexed THEN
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

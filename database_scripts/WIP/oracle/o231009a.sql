/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: TIP
       date: 10/09/2023
   versions: 10.17.1
      issue: DB Compare mismatch issues
       desc: 
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  object_not_exists EXCEPTION;
  column_list_indexed EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_list_indexed, -1408);
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
  
BEGIN
  filename := 'o231009a';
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
	
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX G_PROGRAM_CODE_REL_AUDIT_PK';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;


        BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX G_PROGRAM_CODE_REL_AUDIT_PK ON G_PROGRAM_CODE_REL_AUDIT (G_PROGRAM_CODE_REL_AUDIT_PK)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
	
     
	  
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX G_ITEM_MASTER_REL_SEGMENT_PK001';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;


        BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX G_ITEM_MASTER_REL_SEGMENT001 ON G_ITEM_MASTER_REL_SEGMENT (PART_NUMBER, BUSINESS_UNIT, ELEMENT_ID, ORIG_BUSINESS_UNIT)';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		BEGIN
			Execute IMMEDIATE 'ALTER TABLE G_BUSINESS_UNIT_EXT MODIFY ENABLE_EMAIL_AGENT DEFAULT ''F''';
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
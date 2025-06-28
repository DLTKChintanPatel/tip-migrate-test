/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: TIP
       date: 10/11/2023
   versions: 10.17.1
      issue: 2019372
       desc: Add CA_SUPREC_POP_HEADER_AUDIT1 to CA_SUPREC_POP_HEADER_AUDIT table,
			 Add LOG_DATE  , G_EXPORT_IMPORT_LOG_PK  columns to G_EXPORT_IMPORT_LOG001 index in G_EXPORT_IMPORT_LOG table.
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
  filename := 'o231011f';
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
	  
		--CA_SUPREC_POP_HEADER_AUDIT
		
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX "CA_SUPREC_POP_HEADER_AUDIT1"';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

        BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX "CA_SUPREC_POP_HEADER_AUDIT1" ON "CA_SUPREC_POP_HEADER_AUDIT" ("CASN", "CA_LETTER", "REVISION", "BUSINESS_UNIT")';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
	
     
		--G_EXPORT_IMPORT_LOG
	  
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX G_EXPORT_IMPORT_LOG001';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;


        BEGIN
            Execute IMMEDIATE 'CREATE INDEX G_EXPORT_IMPORT_LOG001 ON G_EXPORT_IMPORT_LOG ( BUSINESS_UNIT , LOG_DATE  , G_EXPORT_IMPORT_LOG_PK  )';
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
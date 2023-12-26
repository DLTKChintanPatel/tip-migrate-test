/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2022
   mods by: Enosis
   date: 10/11/2023
   versions: 10.17.1
   issue: 2019372
   desc:  Add G_PROGRAM_CODE_REL_PK as an non-clustered unique index  in G_PROGRAM_CODE_REL table.
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  indexCount NUMBER;
  object_exists EXCEPTION;
  object_not_exists EXCEPTION;
  column_list_indexed EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  PRAGMA EXCEPTION_INIT(column_list_indexed, -1408);
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
BEGIN
  filename := 'o231011e';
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
	
		
		--AM_COMM_TO_CRIT
		BEGIN
            Execute IMMEDIATE 'CREATE  INDEX "AM_COMM_TO_CRIT002" ON "AM_COMM_TO_CRIT" ("BUSINESS_UNIT", "R_STATUS")';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--AM_COMM_TO_CRIT_HIST
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX "AM_COMM_TO_CRIT_HIST001" ON "AM_COMM_TO_CRIT_HIST" ( "BUSINESS_UNIT", "COMM_REF_NUM", "CRIT_CODE" )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--AM_OBJ_COMMENTS
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX "AM_OBJ_COMMENTS002" ON "AM_OBJ_COMMENTS" ( "BUSINESS_UNIT", "R_STATUS" )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--AM_TYPE_EXT
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX "AM_TYPE_PK_PRIMARY"';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX "AM_TYPE_EXT_PK" ON "AM_TYPE_EXT" ( "AM_TYPE_PK" )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--CA_SUPREC_POP_HEADER
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX "CA_SUPREC_POP_HEADER1" ON "CA_SUPREC_POP_HEADER" ( "CASN", "CA_LETTER", "REVISION", "BUSINESS_UNIT" )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--CONDITIONAL_FORMAT
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX "CONDITIONAL_FORMAT_ID_01" ON "CONDITIONAL_FORMAT" ( "CONDITIONAL_FORMAT_ID" )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--DATA_SEGMENT_SUP_OVERRIDE
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX "DATA_SEGMENT_SUP_OVERRIDE_PK" ON "DATA_SEGMENT_SUP_OVERRIDE" ( "DATA_SEGMENT_SUP_OVERRIDE_PK" )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		
		---not tested---
		
	    --G_SN_TRANSACTIONS
		BEGIN
            Execute IMMEDIATE 'CREATE UNIQUE INDEX "G_SN_TRANSACTIONS_PK" ON "G_SN_TRANSACTIONS" ( "G_SN_TRANSACTIONS_PK" )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		--IP_COMM_CRIT_HIST
	    BEGIN
		    Execute IMMEDIATE 'DROP INDEX "IPCOMMCRITHIST001"';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX "IP_COMM_CRIT_HIST001"';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX "IP_COMM_CRIT_HIST002"';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
		
		BEGIN
		    Execute IMMEDIATE 'DROP INDEX "IP_COMM_CRIT_HIST003"';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

        BEGIN
            Execute IMMEDIATE 'CREATE  INDEX "IP_COMM_CRIT_HIST001" ON "IP_COMM_CRIT_HIST" ( "BUSINESS_UNIT", "CRIT_CODE", "CRIT_STATUS" )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;
		
		BEGIN
            Execute IMMEDIATE 'CREATE  INDEX "IP_COMM_CRIT_HIST002" ON "IP_COMM_CRIT_HIST" ( "BUSINESS_UNIT", "CRIT_CODE", "CRIT_REV" )';
        EXCEPTION
        WHEN object_exists THEN
            NULL;
		WHEN column_list_indexed THEN
			NULL;
        END;

        BEGIN
            Execute IMMEDIATE 'CREATE  INDEX "IP_COMM_CRIT_HIST003" ON "IP_COMM_CRIT_HIST" ( "CRIT_CODE", "BUSINESS_UNIT")';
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
/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 12/15/2021
   versions: 10.0.0.16
      issue: TWJ-2109
       desc: Update SR_QIC_RANKS modify REVISION to NOT NULL
			 Change length = 50 of WORK_ORDER in STG_REPAIR_ORDER table 
			 Change length = 20 of SUBSCRIPTION_IDENT in RSK_SUBSCRIPTION_RELATION table 
*/

DECLARE 
	filename VARCHAR(10);
	res NUMBER;
	record_exists number := 0;
	column_not_exists EXCEPTION;
	PRAGMA EXCEPTION_INIT(column_not_exists, -904);
	already_not_null EXCEPTION;
	PRAGMA EXCEPTION_INIT(already_not_null, -1442);
BEGIN
  filename := 'o211215h';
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
			execute immediate 'UPDATE SR_QIC_RANKS SET REVISION = 1 WHERE REVISION IS NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		END;
		
		BEGIN
			execute immediate 'ALTER TABLE SR_QIC_RANKS MODIFY REVISION NOT NULL';
		EXCEPTION
		  WHEN column_not_exists THEN NULL;
		  WHEN already_not_null THEN NULL;
		END;


		BEGIN
			Execute Immediate 'ALTER TABLE STG_REPAIR_ORDER MODIFY WORK_ORDER VARCHAR2(50 CHAR)';
		EXCEPTION
			WHEN column_not_exists THEN NULL;
		END;

		BEGIN
			Execute Immediate 'ALTER TABLE RSK_SUBSCRIPTION_RELATION MODIFY SUBSCRIPTION_IDENT VARCHAR2(20 CHAR)';
		EXCEPTION
			WHEN column_not_exists THEN NULL;
		END;
		
		
		-- ----------------------------------------------------------------------
		-- This EXECUTE MUST be here to prevent this batch from running again
		-- ----------------------------------------------------------------------
	  update_end_step(filename);
      COMMIT;
	  
    END;
  End If;	 
END;
/
Exit;
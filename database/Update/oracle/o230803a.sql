/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2023
    mods by: Enosis
       date: 08/03/2023
   versions: 10.0.0.17
      issue: TWJ-11148
       desc: DROP CM_PROCESS_REPORT1, PK_GT_STOCK_ROOM_EXT, STG_PO_DISTRIBUTIONS001, AM_PROCESS_TO_CRIT_HIST001, GSERIALASSIGN003, GSERIALASSIGN004, GSERIALASSIGN005, GSERIALASSIGN006 index and add indices 
*/

DECLARE 
  filename varchar(10);
  res NUMBER;
  object_exists EXCEPTION;
  object_not_exists EXCEPTION;
  nonexistent_constraint EXCEPTION;
  primary_key_exist EXCEPTION;
  PRAGMA EXCEPTION_INIT(object_exists, -955);
  PRAGMA EXCEPTION_INIT(object_not_exists, -1418);
  PRAGMA EXCEPTION_INIT(nonexistent_constraint, -2443);
  PRAGMA EXCEPTION_INIT(primary_key_exist, -2260);
  
BEGIN
  filename := 'o230803a';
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
		Execute Immediate 'Alter Table GT_STOCK_ROOM_EXT Drop Constraint PK_GT_STOCK_ROOM_EXT';
		EXCEPTION
		WHEN nonexistent_constraint THEN
			NULL;
		END;
	
		BEGIN
		Execute IMMEDIATE 'DROP INDEX PK_GT_STOCK_ROOM_EXT';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;
	
		BEGIN
			Execute Immediate 
				'Alter Table GT_STOCK_ROOM_EXT Add Constraint GT_STOCK_ROOM_EXT_PK Primary Key (BUSINESS_UNIT, STOCK_ROOM)';
			EXCEPTION
			WHEN primary_key_exist THEN
				NULL;
		END;
		
		BEGIN
			Execute Immediate 
			 'CREATE UNIQUE INDEX GT_STOCK_ROOM_EXT_PK ON GT_STOCK_ROOM_EXT (BUSINESS_UNIT, STOCK_ROOM)';
			EXCEPTION
			WHEN object_exists THEN
				NULL;
		END;
	
		
		
		BEGIN
		Execute Immediate
			'DROP INDEX CM_PROCESS_REPORT1';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
		Execute Immediate
			'DROP INDEX STG_PO_DISTRIBUTIONS001';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
		Execute Immediate
			'DROP INDEX AM_PROCESS_TO_CRIT_HIST001';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
		Execute Immediate
			'DROP INDEX GSERIALASSIGN003';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
		Execute Immediate
			'DROP INDEX GSERIALASSIGN004';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
		Execute Immediate
			'DROP INDEX GSERIALASSIGN005';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
		Execute Immediate
			'DROP INDEX GSERIALASSIGN006';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
		Execute Immediate
			'DROP INDEX SR_PN_CERT_AUDIT001';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;

		BEGIN
		Execute Immediate
			'DROP INDEX SR_PN_CERT003';
		EXCEPTION
		WHEN object_not_exists THEN
			NULL;
		END;





		BEGIN
			execute immediate 
				'CREATE UNIQUE INDEX CM_PROCESS_REPORT001 ON CM_PROCESS_REPORT (CM_RPT_TYPE, BUSINESS_UNIT)';
			EXCEPTION
			WHEN object_exists THEN
				NULL;
		END;

		BEGIN
			execute immediate 
				'CREATE INDEX STG_PO_DISTRIBUTIONS_001 ON STG_PO_DISTRIBUTIONS (BUSINESS_UNIT, TRANS_TYPE, RECEIVER_NUM, R_STATUS)';
			EXCEPTION
			WHEN object_exists THEN
				NULL;
		END;

		BEGIN
			execute immediate 
				'CREATE UNIQUE INDEX AM_PROCESS_TO_CRIT001 ON AM_PROCESS_TO_CRIT (BUSINESS_UNIT, PROCESS_CODE, CRIT_CODE)';
			EXCEPTION
			WHEN object_exists THEN
				NULL;
		END;

		BEGIN
			execute immediate 
				'CREATE INDEX AM_PROCESS_TO_CRIT_HIST001 ON AM_PROCESS_TO_CRIT_HIST (BUSINESS_UNIT, PROCESS_CODE, CRIT_CODE)';
			EXCEPTION
			WHEN object_exists THEN
				NULL;
		END;

		BEGIN
			execute immediate 
				'CREATE INDEX GSERIALASSIGN003 ON G_SERIAL_ASSIGN (BUSINESS_UNIT, WORK_ORDER)';
			EXCEPTION
			WHEN object_exists THEN
				NULL;
		END;

		BEGIN
			execute immediate 
				'CREATE INDEX GSERIALASSIGN004 ON G_SERIAL_ASSIGN (BUSINESS_UNIT, WORK_ORDER, SERIALNUM)';
			EXCEPTION
			WHEN object_exists THEN
				NULL;
		END;

		BEGIN
			execute immediate 
				'CREATE INDEX GSERIALASSIGN005 ON G_SERIAL_ASSIGN (WORK_ORDER, LAST_OPERATION, BUSINESS_UNIT)';
			EXCEPTION
			WHEN object_exists THEN
				NULL;
		END;

		BEGIN
			execute immediate 
				'CREATE INDEX GSERIALASSIGN006 ON G_SERIAL_ASSIGN (CUST_SERIAL_NUMBER)';
			EXCEPTION
			WHEN object_exists THEN
				NULL;
		END;

		BEGIN
			execute immediate 
				'CREATE INDEX SR_PN_CERT003 ON SR_PN_CERT (SUPPLIER_NUMBER, BUSINESS_UNIT, SITE_CODE)';
			EXCEPTION
			WHEN object_exists THEN
				NULL;
		END;

		BEGIN
			execute immediate 
				'CREATE INDEX SR_PN_CERT_AUDIT001 ON SR_PN_CERT_AUDIT (BUSINESS_UNIT, SUPPLIER_NUMBER, PART_NUMBER, SITE_CODE, HOST_ORGANIZATION)';
			EXCEPTION
			WHEN object_exists THEN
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
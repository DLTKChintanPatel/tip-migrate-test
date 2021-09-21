/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Enosis
       date: 09/03/2021
   versions: 10.0.0.16
      issue: TWJ-4543
       desc: Convert all database datetime to UTC date time
*/


DECLARE 
  filename varchar(10);
  currentfilename varchar(15);
  res NUMBER;
  table_does_not_exist EXCEPTION;
  version varchar(10);
  PRAGMA EXCEPTION_INIT(table_does_not_exist, -942);
BEGIN
  filename := 'o210903c';
  version := '10.0.0.16';
  res := update_begin_step(filename, version);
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

    currentfilename := 'o210903c1';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_HOST_SAP_HEADER 
			SET IMPORT_DATE = CAST(IMPORT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE IMPORT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c2';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_HOST_SERIAL_ASSIGNMENTS 
			SET OPDATETIME = CAST(OPDATETIME AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE OPDATETIME IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c3';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_HOST_SERIAL_ASSIGNMENTS 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c4';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_HOST_SERVICE_CONFIG 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c5';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_HOST_SERVICE_SYSTEM 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c6';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_HOST_SNASSIGN_TRANS_TYPE 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c7';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_HOST_TABLE_DATES 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c8';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_HOST_TRANS 
			SET DATE_COMPLETED = CAST(DATE_COMPLETED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_COMPLETED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c9';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_HOST_TRANS 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c10';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_HOST_TRANS_DISP 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c11';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_HOST_TRANS_DISP 
			SET SHELF_LIFE_EXPIRE = CAST(SHELF_LIFE_EXPIRE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SHELF_LIFE_EXPIRE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c12';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_HOST_VENDOR_PART_STATUS 
			SET HOST_TRANS_DATE = CAST(HOST_TRANS_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_TRANS_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c13';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_HOST_VENDOR_PNCERT 
			SET CHANGE_DATE = CAST(CHANGE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CHANGE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c14';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_HOST_VENDOR_PROCESS 
			SET ADD_DATE = CAST(ADD_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE ADD_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c15';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_HOST_VENDOR_STATUS 
			SET C_DATETIME = CAST(C_DATETIME AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE C_DATETIME IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c16';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_INSP_SKILL_CLASS 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c17';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_INSP_SKILL_LEVEL 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c18';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_INSP_SKILL_LEVEL_AUDIT 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c19';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_INTERFACE_PROFILE 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c20';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_ITEM_MASTER_HOLD 
			SET DATE_HELD = CAST(DATE_HELD AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_HELD IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c21';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_ITEM_MASTER_HOLD 
			SET DATE_RELEASED = CAST(DATE_RELEASED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_RELEASED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c22';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_INTERFACE_PROFILE_BU 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c23';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_ITEM_MASTER 
			SET HOST_LAST_IMPORT_DATE = CAST(HOST_LAST_IMPORT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_IMPORT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c24';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_ITEM_MASTER 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c25';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_ITEM_MASTER_HOLD_AUDIT 
			SET DATE_HELD = CAST(DATE_HELD AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_HELD IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c26';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_ITEM_MASTER_HOLD_AUDIT 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c27';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_KEYWORD 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c28';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_LAST_UPDATE 
			SET LAST_UPDATE = CAST(LAST_UPDATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LAST_UPDATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c29';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_LOCATION_CODES 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c30';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_LOCATION_CODES 
			SET HOST_LAST_IMPORT_DATE = CAST(HOST_LAST_IMPORT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_IMPORT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c31';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_LOCK_FILE 
			SET LOCK_DATE = CAST(LOCK_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LOCK_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c32';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_LOGGED_IN_USERS 
			SET CONNECT_TIME = CAST(CONNECT_TIME AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CONNECT_TIME IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c33';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_LOGGED_IN_USERS 
			SET LAST_ACTIVE = CAST(LAST_ACTIVE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LAST_ACTIVE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c34';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_LOT_TRANSACTIONS 
			SET HOST_LAST_IMPORT_DATE = CAST(HOST_LAST_IMPORT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_IMPORT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c35';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_MANUFACTURING_CHANGE_RECORD 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c36';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_ITEM_MASTER_HOLD 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c37';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_ITEM_MASTER_HOLD_AUDIT 
			SET DATE_RELEASED = CAST(DATE_RELEASED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_RELEASED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c38';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_MANUFACTURING_PLAN 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c39';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_MANUFACTURING_PLAN_AUDIT 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c40';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_MODEL_NUMBER 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c41';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_NOTIFICATION 
			SET SCHEDULED_DATETIME = CAST(SCHEDULED_DATETIME AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SCHEDULED_DATETIME IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c42';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_NOTIFICATION 
			SET ENTERED_DATETIME = CAST(ENTERED_DATETIME AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE ENTERED_DATETIME IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c43';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_NOTIFICATION 
			SET SENT_DATETIME = CAST(SENT_DATETIME AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SENT_DATETIME IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c44';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_NOTIFICATION_TEMPLATE 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c45';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_OPERATION 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c46';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_OPERATION 
			SET HOST_LAST_IMPORT_DATE = CAST(HOST_LAST_IMPORT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_IMPORT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c47';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_OPERATION_CUSTOM_POPUP 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c48';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_OPERATION_STATUS 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c49';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_OPERATION_HIST 
			SET HOST_LAST_IMPORT_DATE = CAST(HOST_LAST_IMPORT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_IMPORT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c50';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_OPERATION_HIST 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c51';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_PART_CRITICALITY 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c52';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_OPERATION_STATUS_HIST 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c53';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_PART_GROUP 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c54';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_PART_MOD 
			SET DATE_APPLIED = CAST(DATE_APPLIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_APPLIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c55';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_PART_MOD 
			SET DATE_REMOVED = CAST(DATE_REMOVED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REMOVED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c56';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_PLAN_APPR 
			SET TRANSACTION_COMPLETED = CAST(TRANSACTION_COMPLETED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE TRANSACTION_COMPLETED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c57';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_PLAN_APPR_TYPE_APPR_GRP 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c58';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_PLANNING_APPROVAL_TYPE 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c59';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_PLANNING_TYPE 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c60';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_PN_TO_OPERATION 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c61';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_PROCESS_CODES 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c62';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_PROCESS_OPTIONS 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c63';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_PROCESS_SERVICE_OPTIONS 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c64';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_PROGRAM_CODE 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c65';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_PROJECT 
			SET HOST_LAST_IMPORT_DATE = CAST(HOST_LAST_IMPORT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_IMPORT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c66';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_PROJECT 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c67';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_PROJECT_ID_REL 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c68';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_PROJECT_ID_REL_AUDIT 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c69';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_PROJECT_TASK 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c70';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_REPAIR_ORDERS 
			SET DATE_CREATED = CAST(DATE_CREATED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_CREATED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c71';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_REPAIR_ORDERS 
			SET DATE_CLOSED = CAST(DATE_CLOSED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_CLOSED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c72';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_REPAIR_ORDERS 
			SET PROMISE_DATE = CAST(PROMISE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROMISE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c73';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_REPAIR_ORDERS 
			SET HOST_LAST_IMPORT_DATE = CAST(HOST_LAST_IMPORT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_IMPORT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c74';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_REPAIR_ORDERS 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c75';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_RISK_ASSESSMENT_LEVEL 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c76';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_ROUTE_CODE 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c77';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_ROUTE_CODE 
			SET HOST_LAST_IMPORT_DATE = CAST(HOST_LAST_IMPORT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_IMPORT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c78';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_ROUTE_OPERATION_STEPS 
			SET HOST_LAST_IMPORT_DATE = CAST(HOST_LAST_IMPORT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_IMPORT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c79';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_SEC_TO_AM_TYPE 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c80';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_SAMPLE_LETTERS_EXT 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c81';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_SEC_TO_APPR_GRP 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c82';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_SEC_TO_APQ_TYPE 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c83';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_SAMPLE_LEVELS_EXT 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c84';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_SAMPLE_PLANS_EXT 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c85';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_SEC_TO_CH_TYPE 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c86';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_SEC_TO_CA_TYPE 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c87';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_SEC_TO_NC_TYPE 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c88';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_SEC_TO_DIS_CD_REL 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c89';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_SEC_TO_FME_TYPE 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c90';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_SEC_TO_DM_TYPE 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c91';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_SEC_TO_RSK_TYPE 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c92';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_SEC_TO_SPR_TYPE 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c93';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_SERIAL_ASSIGN 
			SET OPDATETIME = CAST(OPDATETIME AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE OPDATETIME IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c94';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_SERIAL_ASSIGN 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c95';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_SERIAL_ASSIGN_AUDIT 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c96';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_SERIAL_ASSIGN_AUDIT 
			SET HOST_LAST_IMPORT_DATE = CAST(HOST_LAST_IMPORT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_IMPORT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c97';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_SETUP 
			SET REVISION_DATE = CAST(REVISION_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE REVISION_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c98';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_SKILL_LEVEL_OVERRIDE 
			SET DATE_APPROVED = CAST(DATE_APPROVED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_APPROVED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c99';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_SERIAL_ASSIGN 
			SET HOST_LAST_IMPORT_DATE = CAST(HOST_LAST_IMPORT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_IMPORT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c100';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_SERIAL_ASSIGN_AUDIT 
			SET OPDATETIME = CAST(OPDATETIME AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE OPDATETIME IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c101';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_SKILLS_TO_EMP 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c102';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_SKILLS_TO_EMP_HIST 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c103';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_SN_TRANSACTIONS 
			SET HOST_LAST_IMPORT_DATE = CAST(HOST_LAST_IMPORT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_IMPORT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c104';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_STANDARD_CLOSURE 
			SET NDATE = CAST(NDATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NDATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c105';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_STANDARD_DISP 
			SET NDATE = CAST(NDATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NDATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c106';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_STANDARD_TEXT 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c107';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_SKILLS_TO_EMP_TEST 
			SET DATE_CLASS_TAKEN = CAST(DATE_CLASS_TAKEN AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_CLASS_TAKEN IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c108';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_SUBSCRIPTION_IDENT 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c109';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_TABLE_DATES 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c110';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_TASK_CODE 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c111';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_TASK_PLAN_HIST 
			SET DATE_ACTION_DUE = CAST(DATE_ACTION_DUE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_ACTION_DUE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c112';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_TASK_PLAN 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c113';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_TASK_PLAN_HIST 
			SET DATE_VERIFIED = CAST(DATE_VERIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_VERIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c114';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_TASK_PLAN_HIST 
			SET NEXT_ESC_DATE = CAST(NEXT_ESC_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NEXT_ESC_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c115';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_TASK_PLAN_HIST 
			SET DATE_EXTENDED = CAST(DATE_EXTENDED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_EXTENDED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c116';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_TASK_PLAN_HIST 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c117';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_TASK_PLAN_TEMPLATE_UPPER 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c118';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_TASK_PLAN_TEMPLATE_LOWER 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c119';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_TEST_WEEK 
			SET TWFD = CAST(TWFD AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE TWFD IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c120';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_TEST_WEEK 
			SET TWLD = CAST(TWLD AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE TWLD IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c121';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_TMP_EMAIL_MSG 
			SET TIMESTAMP = CAST(TIMESTAMP AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE TIMESTAMP IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c122';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_TRANSACT_LOG 
			SET TRANSACT_DATE = CAST(TRANSACT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE TRANSACT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c123';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_UI_ASSET_SPEC_DATA 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c124';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_TRANSACTION_AUDIT 
			SET TRANSACTION_DATE = CAST(TRANSACTION_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE TRANSACTION_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c125';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_UI_CUSTOM_RECORDS 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c126';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_UI_ELEMENTS 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c127';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_UI_ELEMENTS_DATA 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c128';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_UID_ENUM_VALUES 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c129';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_UID_ENUM_VALUES_AUDIT 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c130';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_UID_REGISTRY 
			SET UID_PREP_DATE = CAST(UID_PREP_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE UID_PREP_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c131';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_UID_REGISTRY 
			SET UID_TRANSMIT_DATE = CAST(UID_TRANSMIT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE UID_TRANSMIT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c132';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_UID_REGISTRY 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c133';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_UID_REGISTRY_AUDIT 
			SET UID_PREP_DATE = CAST(UID_PREP_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE UID_PREP_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c134';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_UID_REGISTRY_AUDIT 
			SET UID_TRANSMIT_DATE = CAST(UID_TRANSMIT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE UID_TRANSMIT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c135';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_UPGRADE_INFO 
			SET VERSION_DATE = CAST(VERSION_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE VERSION_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c136';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_UID_REGISTRY_AUDIT 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c137';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_VENDOR 
			SET HOST_LAST_IMPORT_DATE = CAST(HOST_LAST_IMPORT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_IMPORT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c138';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_VENDOR_HIST 
			SET HOST_LAST_IMPORT_DATE = CAST(HOST_LAST_IMPORT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_IMPORT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c139';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_VENDOR_HIST 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c140';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_CLASS_CODE_EXT 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c141';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_WAREHOUSE_TO_ITEM_REL 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c142';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_WORK_CENTER 
			SET HOST_LAST_IMPORT_DATE = CAST(HOST_LAST_IMPORT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_IMPORT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c143';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_WORK_ORDER_OPERATION_STEPS 
			SET HOST_LAST_IMPORT_DATE = CAST(HOST_LAST_IMPORT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_IMPORT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c144';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_WORK_ORDERS 
			SET ADDDATE = CAST(ADDDATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE ADDDATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c145';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_WORK_ORDERS 
			SET JOBDATE = CAST(JOBDATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE JOBDATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c146';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_WORK_ORDERS 
			SET SCH_COMPLETE_DATE = CAST(SCH_COMPLETE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SCH_COMPLETE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c147';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_CLAUSE_CODE 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c148';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_COMPLAINT_CODE 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c149';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_WORK_ORDERS 
			SET DATE_MODIFIED_ROUTING = CAST(DATE_MODIFIED_ROUTING AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED_ROUTING IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c150';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_WORK_ORDERS 
			SET HOST_LAST_IMPORT_DATE = CAST(HOST_LAST_IMPORT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_IMPORT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c151';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_WORK_ORDERS_AUDIT 
			SET ADDDATE = CAST(ADDDATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE ADDDATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c152';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_WORK_ORDERS_AUDIT 
			SET JOBDATE = CAST(JOBDATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE JOBDATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c153';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_WORK_ORDERS_AUDIT 
			SET SCH_COMPLETE_DATE = CAST(SCH_COMPLETE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SCH_COMPLETE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c154';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_WORK_ORDERS_AUDIT 
			SET DATE_MODIFIED_ROUTING = CAST(DATE_MODIFIED_ROUTING AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED_ROUTING IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c155';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_WORK_ORDERS_AUDIT 
			SET HOST_LAST_IMPORT_DATE = CAST(HOST_LAST_IMPORT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_IMPORT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c156';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_WORK_ORDERS_PICK_LIST 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c157';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_WORK_ORDERS_AUDIT 
			SET CONFIG_EFF_DATE = CAST(CONFIG_EFF_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CONFIG_EFF_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c158';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_WORK_ORDERS_PICK_LIST 
			SET HOST_LAST_IMPORT_DATE = CAST(HOST_LAST_IMPORT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_IMPORT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c159';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GD_PROGRAM_TO_LOGIN 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c160';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_ATTACH_HIST 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c161';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_CAL_CRITERIA 
			SET CRIT_DATE = CAST(CRIT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CRIT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c162';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GD_PROJECT_TO_LOGIN 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c163';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_CAL_RECORD 
			SET COMPLETE_DATE = CAST(COMPLETE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE COMPLETE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c164';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_CAL_CRITERIAHST 
			SET CRIT_DATE = CAST(CRIT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CRIT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c165';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_CAL_RECORD 
			SET NEXT_CAL_DATE = CAST(NEXT_CAL_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NEXT_CAL_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c166';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_CAL_RECORD 
			SET CAL_DUE_DATE = CAST(CAL_DUE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CAL_DUE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c167';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_CAL_RECORD 
			SET START_DATE = CAST(START_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE START_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c168';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_CAL_RECORD 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c169';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_CAL_RECORD 
			SET HOST_LAST_IMPORT_DATE = CAST(HOST_LAST_IMPORT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_IMPORT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c170';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_CAL_STD_USED 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c171';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_CAL_RESULT_HIST 
			SET REVISION_DATE = CAST(REVISION_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE REVISION_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c172';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_CAL_STD_USED_HIST 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c173';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_COMM_CODE 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c174';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_CAL_RESULT 
			SET REVISION_DATE = CAST(REVISION_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE REVISION_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c175';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_CONSUMABLE_USE 
			SET IN_DATE = CAST(IN_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE IN_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c176';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_COMM_CRIT 
			SET CRIT_DATE = CAST(CRIT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CRIT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c177';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_CATEGORY 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c178';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_CONSUMABLES 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c179';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_COMM_CRIT_HIST 
			SET CRIT_DATE = CAST(CRIT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CRIT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c180';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_CONSUMABLE_USE 
			SET OUT_DATE = CAST(OUT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE OUT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c181';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_CUST_TRANS 
			SET OUT_DATE = CAST(OUT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE OUT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c182';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_CUST_TRANS 
			SET SHIPPER_AUTH_DATE = CAST(SHIPPER_AUTH_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SHIPPER_AUTH_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c183';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_CUST_TRANS 
			SET SHIPPER_DATE = CAST(SHIPPER_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SHIPPER_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c184';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_CUST_TRANS 
			SET IN_DATE = CAST(IN_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE IN_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c185';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_CUST_TRANS 
			SET DUE_DATE = CAST(DUE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DUE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c186';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_FED_SUPPLY_CODE_EXT 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c187';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_INDUSTRIAL_SEC_CLASS 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c188';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_CUSTOM_DATA 
			SET DATE_VALUE = CAST(DATE_VALUE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_VALUE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c189';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_CUSTOM_DATA 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c190';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_FED_SUPPLY_CLASS 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c191';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_INVENTORY 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c192';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_INTERVAL 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c193';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_INTERVAL_RESULT 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c194';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_INVENTORY 
			SET LAST_ACTIVITY = CAST(LAST_ACTIVITY AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LAST_ACTIVITY IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c195';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_INVENTORY_TRANS 
			SET TRANS_DATE = CAST(TRANS_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE TRANS_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c196';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_MASTER 
			SET LAST_CAL_DATE = CAST(LAST_CAL_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LAST_CAL_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c197';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_LOCATION 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c198';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_MASTER 
			SET STATUS_CODE_DATE = CAST(STATUS_CODE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE STATUS_CODE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c199';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_MASTER 
			SET LAST_ACTIVITY_DATE = CAST(LAST_ACTIVITY_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LAST_ACTIVITY_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c200';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_MASTER 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c201';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_MASTER 
			SET INV_POST_DATE = CAST(INV_POST_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE INV_POST_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c202';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_MASTER 
			SET INV_DATE = CAST(INV_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE INV_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c203';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_MASTER_HIST 
			SET LAST_ACTIVITY_DATE = CAST(LAST_ACTIVITY_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LAST_ACTIVITY_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c204';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_MASTER 
			SET HOST_LAST_IMPORT_DATE = CAST(HOST_LAST_IMPORT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_IMPORT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c205';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_MASTER_HIST 
			SET LAST_CAL_DATE = CAST(LAST_CAL_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LAST_CAL_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c206';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_MASTER_HIST 
			SET CAL_DUE_DATE = CAST(CAL_DUE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CAL_DUE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c207';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_MASTER_HIST 
			SET STATUS_CODE_DATE = CAST(STATUS_CODE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE STATUS_CODE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c208';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_MASTER 
			SET RECALC_CAL_STATUS_DATE = CAST(RECALC_CAL_STATUS_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE RECALC_CAL_STATUS_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c209';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_MASTER_HIST 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c210';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_MASTER_HIST 
			SET ESC_CALIB_DATE = CAST(ESC_CALIB_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE ESC_CALIB_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c211';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_MASTER_HIST 
			SET ESC_TRANS_DATE = CAST(ESC_TRANS_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE ESC_TRANS_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c212';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_MASTER_HIST 
			SET INV_DATE = CAST(INV_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE INV_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c213';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_MASTER_HIST 
			SET CONTRACT_POST_DATE = CAST(CONTRACT_POST_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CONTRACT_POST_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c214';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_MASTER_HIST 
			SET INV_POST_DATE = CAST(INV_POST_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE INV_POST_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c215';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_MASTER_HIST 
			SET DUE_DATE = CAST(DUE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DUE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c216';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_MASTER_USAGE 
			SET DATE_USED = CAST(DATE_USED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_USED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c217';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_NUM_RESULT 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c218';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_MASTER_HIST 
			SET HOST_LAST_IMPORT_DATE = CAST(HOST_LAST_IMPORT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_IMPORT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c219';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_MASTER_HIST 
			SET RECALC_CAL_STATUS_DATE = CAST(RECALC_CAL_STATUS_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE RECALC_CAL_STATUS_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c220';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_PM_CRIT_TO_INTERVAL 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c221';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_PREVENT_MAINTENANCE 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c222';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_PREVENT_MAINTENANCE 
			SET COMPLETE_DATE = CAST(COMPLETE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE COMPLETE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c223';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_PREVENT_MAINTENANCE_HIST 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c224';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_PREVENT_MAINTENANCE_HIST 
			SET COMPLETE_DATE = CAST(COMPLETE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE COMPLETE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c225';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_REPAIR_CD 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c226';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_REPAIR_EXT 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c227';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_RESULT_TOOL_USAGE 
			SET DATE_USED = CAST(DATE_USED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_USED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c228';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_RR_DETAIL 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c229';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_RESULT_TOOL_USAGE_HIST 
			SET DATE_USED = CAST(DATE_USED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_USED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c230';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_RR_HEADER 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c231';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_SKILLS_TO_EMP 
			SET DATE_SKILL_EXPIRES = CAST(DATE_SKILL_EXPIRES AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_SKILL_EXPIRES IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c232';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_SKILLS_TO_EMP 
			SET DATE_SKILL_OBTAINED = CAST(DATE_SKILL_OBTAINED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_SKILL_OBTAINED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c233';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_SKILLS_TO_EMP 
			SET DATE_EXTENDED = CAST(DATE_EXTENDED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_EXTENDED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c234';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_SKILLS_TO_EMP 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c235';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_SKILLS_TO_EMP_HIST 
			SET DATE_SKILL_OBTAINED = CAST(DATE_SKILL_OBTAINED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_SKILL_OBTAINED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c236';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_SKILLS_TO_EMP_HIST 
			SET DATE_SKILL_EXPIRES = CAST(DATE_SKILL_EXPIRES AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_SKILL_EXPIRES IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c237';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_SKILLS_TO_EMP_HIST 
			SET DATE_EXTENDED = CAST(DATE_EXTENDED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_EXTENDED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c238';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_SKILLS_TO_EMP_HIST 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c239';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_STATUS 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c240';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_STOCK_ROOM_EXT 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c241';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_STD_USED_HIST 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c242';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_TOOL_CLASS 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c243';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_TOOL_CRITICALITY 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c244';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_TOOL_FAMILY 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c245';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_TOOL_FAMILY 
			SET GT_CRON_RUN_DATE = CAST(GT_CRON_RUN_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE GT_CRON_RUN_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c246';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_TOOL_LIMITATIONS 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c247';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_TRANS_USE_C 
			SET IN_DATE = CAST(IN_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE IN_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c248';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_TRANS_USE_C 
			SET OUT_DATE = CAST(OUT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE OUT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c249';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_TST_STATION 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c250';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_TST_STATION_HST 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c251';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_TYPE_HIST 
			SET REV_DATE = CAST(REV_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE REV_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c252';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_TYPE 
			SET REV_DATE = CAST(REV_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE REV_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c253';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_VEND_USE 
			SET OUT_DATE = CAST(OUT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE OUT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c254';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE GT_VEND_USE 
			SET DUE_DATE = CAST(DUE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DUE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c255';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IM_CUSTOM_DATA 
			SET DATE_VALUE = CAST(DATE_VALUE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_VALUE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c256';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IM_CUSTOM_DATA 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c257';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IM_MATERIAL_ALLOCATION 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c258';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IM_MATERIAL_ALLOCATION 
			SET DATE_CURED = CAST(DATE_CURED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_CURED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c259';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE INT_SN_TRANS_TMP 
			SET OPDATETIME = CAST(OPDATETIME AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE OPDATETIME IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c260';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_COMM_CRIT 
			SET CRIT_DATE = CAST(CRIT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CRIT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c261';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE INT_SN_TRANS_TMP 
			SET HOST_LAST_IMPORT_DATE = CAST(HOST_LAST_IMPORT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_IMPORT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c262';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_ATTACH_HIST 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c263';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_COMM_CRIT_HIST 
			SET CRIT_DATE = CAST(CRIT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CRIT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c264';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_COMM_CRIT_HIST 
			SET DATE_APPROVED = CAST(DATE_APPROVED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_APPROVED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c265';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_COMM_CRIT_HIST 
			SET DATE_COMPLETED = CAST(DATE_COMPLETED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_COMPLETED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c266';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_COMM_CRIT 
			SET DATE_COMPLETED = CAST(DATE_COMPLETED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_COMPLETED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c267';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_COMM_CRIT 
			SET DATE_APPROVED = CAST(DATE_APPROVED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_APPROVED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c268';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_COMM_TO_CRIT_EXT 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c269';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_CRITERIA 
			SET CRIT_DATE = CAST(CRIT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CRIT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c270';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_CRITERIA 
			SET DATE_APPROVED = CAST(DATE_APPROVED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_APPROVED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c271';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_CRITERIA 
			SET HOST_LAST_IMPORT_DATE = CAST(HOST_LAST_IMPORT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_IMPORT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c272';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_CRITERIA 
			SET DATE_COMPLETED = CAST(DATE_COMPLETED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_COMPLETED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c273';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_CRITERIA_HIST 
			SET CRIT_DATE = CAST(CRIT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CRIT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c274';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_CRITERIA_HIST 
			SET DATE_COMPLETED = CAST(DATE_COMPLETED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_COMPLETED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c275';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_CRITERIA_HIST 
			SET DATE_APPROVED = CAST(DATE_APPROVED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_APPROVED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c276';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_CRITERIA_HIST 
			SET HOST_LAST_IMPORT_DATE = CAST(HOST_LAST_IMPORT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_IMPORT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c277';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_CUSTOM_DATA 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c278';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_FIRST_RECEIPT 
			SET REVIEW_DATE = CAST(REVIEW_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE REVIEW_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c279';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_FIRST_RECEIPT 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c280';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_FIRST_RECEIPT 
			SET DATE_COMPLETED = CAST(DATE_COMPLETED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_COMPLETED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c281';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_FIRST_RECEIPT 
			SET FIRST_DATE = CAST(FIRST_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE FIRST_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c282';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_FIRST_RECEIPT 
			SET CONFIG_EFFECTIVE_DATE = CAST(CONFIG_EFFECTIVE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CONFIG_EFFECTIVE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c283';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_CUSTOM_DATA 
			SET DATE_VALUE = CAST(DATE_VALUE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_VALUE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c284';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_FIRST_RECEIPT_AUDIT 
			SET FIRST_DATE = CAST(FIRST_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE FIRST_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c285';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_FIRST_RECEIPT_AUDIT 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c286';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_FIRST_RECEIPT_AUDIT 
			SET REVIEW_DATE = CAST(REVIEW_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE REVIEW_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c287';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_FIRST_RECEIPT_AUDIT 
			SET DATE_COMPLETED = CAST(DATE_COMPLETED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_COMPLETED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c288';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_FIRST_RECEIPT_AUDIT 
			SET CONFIG_EFFECTIVE_DATE = CAST(CONFIG_EFFECTIVE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CONFIG_EFFECTIVE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c289';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_MARINE_LOCATION_POPUP 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c290';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_NUM_RESULT 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c291';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_NUM_CUST_DATA_CALC_HIST 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c292';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_PGRP_TO_CRIT_EXT 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c293';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_OPERATION_TO_CRIT_EXT 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c294';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_PROCESS_TO_CRIT_EXT 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c295';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_RECORD 
			SET DATE_COMPLETED = CAST(DATE_COMPLETED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_COMPLETED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c296';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_RECORD 
			SET DATE_INSP = CAST(DATE_INSP AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_INSP IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c297';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_RECORD 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c298';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_RECORD_AUDIT 
			SET DATE_INSP = CAST(DATE_INSP AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_INSP IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c299';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_RECORD_AUDIT 
			SET DATE_COMPLETED = CAST(DATE_COMPLETED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_COMPLETED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c300';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_RECORD_TO_PROC 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c301';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_RESULT 
			SET REVISION_DATE = CAST(REVISION_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE REVISION_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c302';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_RESULT_AUDIT 
			SET REVISION_DATE = CAST(REVISION_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE REVISION_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c303';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_RESULT_TOOL_USAGE 
			SET DATE_USED = CAST(DATE_USED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_USED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c304';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_RESULT_TOOL_USAGE_HIST 
			SET DATE_USED = CAST(DATE_USED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_USED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c305';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_SAMP_LEVEL 
			SET CHANGE_DATE = CAST(CHANGE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CHANGE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c306';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_SAMP_LEVEL 
			SET NC_START_DATE = CAST(NC_START_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NC_START_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c307';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_RECORD_AUDIT 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c308';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_SAMP_LEVEL 
			SET IP_START_DATE = CAST(IP_START_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE IP_START_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c309';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_SAMP_LEVEL 
			SET CHANGE_EVENT = CAST(CHANGE_EVENT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CHANGE_EVENT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c310';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_SAMP_LEVEL 
			SET SCR_START_DATE = CAST(SCR_START_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SCR_START_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c311';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_SAMP_LEVEL_HIST 
			SET CHANGE_DATE = CAST(CHANGE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CHANGE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c312';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_SAMP_LEVEL_HIST 
			SET NC_START_DATE = CAST(NC_START_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NC_START_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c313';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_SAMP_LEVEL_HIST 
			SET IP_START_DATE = CAST(IP_START_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE IP_START_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c314';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_SAMP_LEVEL_HIST 
			SET SCR_START_DATE = CAST(SCR_START_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SCR_START_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c315';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_SAMP_LEVEL_HIST 
			SET CHANGE_EVENT = CAST(CHANGE_EVENT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CHANGE_EVENT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c316';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_SKILLS_TO_EMP 
			SET DATE_SKILL_OBTAINED = CAST(DATE_SKILL_OBTAINED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_SKILL_OBTAINED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c317';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_SETUP 
			SET REVISION_DATE = CAST(REVISION_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE REVISION_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c318';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_SKILLS_TO_EMP 
			SET DATE_SKILL_EXPIRES = CAST(DATE_SKILL_EXPIRES AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_SKILL_EXPIRES IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c319';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_SETUP 
			SET AUTO_SAMP_RUN_DATE = CAST(AUTO_SAMP_RUN_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE AUTO_SAMP_RUN_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c320';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_SKILLS_TO_EMP 
			SET DATE_EXTENDED = CAST(DATE_EXTENDED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_EXTENDED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c321';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_SKILLS_TO_EMP_HIST 
			SET DATE_EXTENDED = CAST(DATE_EXTENDED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_EXTENDED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c322';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_SKILLS_TO_EMP 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c323';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_SKILLS_TO_EMP_HIST 
			SET DATE_SKILL_OBTAINED = CAST(DATE_SKILL_OBTAINED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_SKILL_OBTAINED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c324';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_SKILLS_TO_EMP_HIST 
			SET DATE_SKILL_EXPIRES = CAST(DATE_SKILL_EXPIRES AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_SKILL_EXPIRES IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c325';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_SKILLS_TO_EMP_HIST 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c326';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_SKIP_LOT 
			SET LAST_SKIP_DATE = CAST(LAST_SKIP_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LAST_SKIP_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c327';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_SKIP_LOT 
			SET LAST_INSPECTION = CAST(LAST_INSPECTION AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LAST_INSPECTION IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c328';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_SKIP_LOT 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c329';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_SKIP_LOT_AUDIT 
			SET LAST_INSPECTION = CAST(LAST_INSPECTION AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LAST_INSPECTION IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c330';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_SKIP_LOT_AUDIT 
			SET LAST_SKIP_DATE = CAST(LAST_SKIP_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LAST_SKIP_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c331';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_SKIP_LOT_AUDIT 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c332';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_TIME 
			SET START_DATE_TIME = CAST(START_DATE_TIME AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE START_DATE_TIME IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c333';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_TIME 
			SET END_DATE_TIME = CAST(END_DATE_TIME AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE END_DATE_TIME IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c334';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_TRANSACT 
			SET DATE_TRANSACT = CAST(DATE_TRANSACT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_TRANSACT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c335';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_TRANSACT 
			SET DATE_CONFIRMED = CAST(DATE_CONFIRMED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_CONFIRMED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c336';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE IP_TYPE 
			SET REVISION_DATE = CAST(REVISION_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE REVISION_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c337';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE LABEL_CHECK_OUT_TOOL_NUM 
			SET DATE_GENERATED = CAST(DATE_GENERATED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_GENERATED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c338';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE LABEL_GT_CAL 
			SET DATE_GENERATED = CAST(DATE_GENERATED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_GENERATED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c339';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE LABEL_IP_INSP 
			SET DATE_GENERATED = CAST(DATE_GENERATED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_GENERATED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c340';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE LABEL_RI_INSP 
			SET DATE_GENERATED = CAST(DATE_GENERATED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_GENERATED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c341';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE LABEL_NC_DFCT 
			SET DATE_GENERATED = CAST(DATE_GENERATED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_GENERATED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c342';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE LABEL_SERIAL_ASSIGN 
			SET "DATE" = CAST("DATE" AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE "DATE" IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c343';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE MATERIAL_EXPIR_SUP_OVERRIDE 
			SET DATE_APPROVED = CAST(DATE_APPROVED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_APPROVED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c344';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE LABEL_SN_INSP 
			SET DATE_GENERATED = CAST(DATE_GENERATED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_GENERATED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c345';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE MSG_JOB 
			SET CREATED = CAST(CREATED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CREATED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c346';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_5WHY_POPUP 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c347';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_5WHY_POPUP_AUDIT 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c348';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_ACTIVITY_LOG 
			SET ACTIVITY_DATE = CAST(ACTIVITY_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE ACTIVITY_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c349';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_AGING 
			SET PREV_ACTION_DATE = CAST(PREV_ACTION_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PREV_ACTION_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c350';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_APPROVALS 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c351';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_AGING 
			SET ACTION_DATE = CAST(ACTION_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE ACTION_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c352';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_APPR 
			SET DATETIME_APPR = CAST(DATETIME_APPR AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATETIME_APPR IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c353';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_CA_POPUP 
			SET MFG_PURCH_DATE = CAST(MFG_PURCH_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE MFG_PURCH_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c354';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_ATTACH_HIST 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c355';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_CA_POPUP 
			SET QA_SUPVR_DATE = CAST(QA_SUPVR_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE QA_SUPVR_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c356';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_CLS_POP_APPR 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c357';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_CLS_POP_DETAIL 
			SET APPROVED_DATE = CAST(APPROVED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE APPROVED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c358';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_CLS_POPUP 
			SET L_I_C_DATE = CAST(L_I_C_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE L_I_C_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c359';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_CLS_POPUP 
			SET INSP_DATE = CAST(INSP_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE INSP_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c360';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_CLS_POPUP 
			SET PBM_DATE = CAST(PBM_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PBM_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c361';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_CLS_POPUP 
			SET MFG_DATE = CAST(MFG_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE MFG_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c362';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_CONCESSION_POPUP 
			SET DATE_MODIFIED_ADVERSE = CAST(DATE_MODIFIED_ADVERSE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED_ADVERSE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c363';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_CONCESSION_POPUP 
			SET DATE_MODIFIED_REASON = CAST(DATE_MODIFIED_REASON AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED_REASON IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c364';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_CONCLUSION_POPUP 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c365';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_CONCESSION_POPUP 
			SET DATE_MODIFIED_EFFECT = CAST(DATE_MODIFIED_EFFECT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED_EFFECT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c366';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_CONCLUSION_POPUP_HIST 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c367';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_CUST_INTERFACE_POPUP 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c368';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_CUST_INTERFACE_POPUP2 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c369';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_CUSTOM_DATA 
			SET DATE_VALUE = CAST(DATE_VALUE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_VALUE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c370';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_CUSTOM_DATA 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c371';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_DEVICE_HISTORY_POPUP 
			SET MANUFACTURE_DATE = CAST(MANUFACTURE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE MANUFACTURE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c372';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_DEVICE_HISTORY_POPUP 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c373';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_DEVICE_HISTORY_POPUP 
			SET EXPIRATION_DATE = CAST(EXPIRATION_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE EXPIRATION_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c374';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_DEVICE_HISTORY_POPUP_HIST 
			SET MANUFACTURE_DATE = CAST(MANUFACTURE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE MANUFACTURE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c375';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_DEVICE_HISTORY_POPUP_HIST 
			SET EXPIRATION_DATE = CAST(EXPIRATION_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE EXPIRATION_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c376';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_DEVICE_HISTORY_POPUP 
			SET DATE_INVEST_ASSIGNED = CAST(DATE_INVEST_ASSIGNED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_INVEST_ASSIGNED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c377';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_DEVICE_HISTORY_POPUP_HIST 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c378';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_DEVICE_HISTORY_POPUP_HIST 
			SET DATE_INVEST_ASSIGNED = CAST(DATE_INVEST_ASSIGNED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_INVEST_ASSIGNED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c379';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_DIS_POPUP 
			SET T_DATE = CAST(T_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE T_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c380';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_DIS_POPUP_HIST 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c381';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_DISP_MANAGER 
			SET DATE_INSPECTED = CAST(DATE_INSPECTED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_INSPECTED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c382';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_DISP_MANAGER 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c383';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_DISP_MANAGER_HIST 
			SET DATE_ACTION_COMPLETED = CAST(DATE_ACTION_COMPLETED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_ACTION_COMPLETED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c384';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_DISP_MANAGER_HIST 
			SET DATE_INSPECTED = CAST(DATE_INSPECTED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_INSPECTED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c385';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_DISP_MANAGER_HIST 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c386';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_FAILURE_DATA_POPUP 
			SET FINDING_DATE = CAST(FINDING_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE FINDING_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c387';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_FAILURE_DATA_POPUP 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c388';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_DISP_MANAGER 
			SET DATE_ACTION_COMPLETED = CAST(DATE_ACTION_COMPLETED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_ACTION_COMPLETED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c389';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_DIS_POPUP 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c390';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_FAILURE_DATA_POPUP_HIST 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c391';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_FAILURE_DATA_POPUP_HIST 
			SET FINDING_DATE = CAST(FINDING_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE FINDING_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c392';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_FAILURE_LEVEL_POPUP 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c393';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_FAILURE_LEVEL_POPUP_HIST 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c394';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_GENERIC_POP1 
			SET OPER_DATE_FAILURE = CAST(OPER_DATE_FAILURE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE OPER_DATE_FAILURE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c395';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_GENERIC_POP1 
			SET QUAL_DATE_FAILURE = CAST(QUAL_DATE_FAILURE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE QUAL_DATE_FAILURE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c396';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_GENERIC_POP13 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c397';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_GENERIC_POP1 
			SET QUAL_DATE_REMOVE = CAST(QUAL_DATE_REMOVE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE QUAL_DATE_REMOVE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c398';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_GENERIC_POP1 
			SET OPER_DATE_REMOVE = CAST(OPER_DATE_REMOVE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE OPER_DATE_REMOVE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c399';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_GENERIC_POP1 
			SET TEST_TECH_DATE = CAST(TEST_TECH_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE TEST_TECH_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c400';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_GENERIC_POP13_HIST 
			SET DATE_EMAIL_SENT = CAST(DATE_EMAIL_SENT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_EMAIL_SENT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c401';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_GENERIC_POP13 
			SET DATE_EMAIL_SENT = CAST(DATE_EMAIL_SENT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_EMAIL_SENT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c402';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_GENERIC_POP13_HIST 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c403';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_GENERIC_POP2 
			SET USER_DATE_2 = CAST(USER_DATE_2 AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE USER_DATE_2 IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c404';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_GENERIC_POP2 
			SET USER_DATE_1 = CAST(USER_DATE_1 AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE USER_DATE_1 IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c405';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_GENERIC_POP2 
			SET USER_DATE_3 = CAST(USER_DATE_3 AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE USER_DATE_3 IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c406';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_GENERIC_POP2 
			SET USER_DATE_5 = CAST(USER_DATE_5 AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE USER_DATE_5 IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c407';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_GENERIC_POP2 
			SET USER_DATE_6 = CAST(USER_DATE_6 AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE USER_DATE_6 IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c408';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_GENERIC_POP2 
			SET USER_DATE_9 = CAST(USER_DATE_9 AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE USER_DATE_9 IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c409';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_GENERIC_POP2 
			SET USER_DATE_8 = CAST(USER_DATE_8 AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE USER_DATE_8 IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c410';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_GENERIC_POP2 
			SET USER_DATE_10 = CAST(USER_DATE_10 AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE USER_DATE_10 IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c411';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_GENERIC_POP3 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c412';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_GENERIC_POP6 
			SET DATE_DISCOVERED = CAST(DATE_DISCOVERED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_DISCOVERED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c413';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_GENERIC_POP2 
			SET USER_DATE_4 = CAST(USER_DATE_4 AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE USER_DATE_4 IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c414';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_HOLD_REL 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c415';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_HOLD_REL_HIST 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c416';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_MARINE_LOCATION_POPUP 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c417';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_PD_POPUP 
			SET BUYERS_DATE = CAST(BUYERS_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE BUYERS_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c418';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_MRB_POPUP 
			SET SUBMITTAL_DATE = CAST(SUBMITTAL_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SUBMITTAL_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c419';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_MRB_POPUP 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c420';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_ROOT_CAUSE_POPUP 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c421';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_ROOT_CAUSE_POPUP_HIST 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c422';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_POPUP 
			SET MFG_OPER_DATE = CAST(MFG_OPER_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE MFG_OPER_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c423';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_MRB_POPUP 
			SET RETURNED_DATE = CAST(RETURNED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE RETURNED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c424';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_TASK_PLAN 
			SET DATE_COMPLETED = CAST(DATE_COMPLETED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_COMPLETED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c425';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_SUBSCRIPTION_RELATION 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c426';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_TASK_PLAN 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c427';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_TASK_PLAN 
			SET DATE_INSPECTED = CAST(DATE_INSPECTED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_INSPECTED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c428';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_TASK_PLAN_HIST 
			SET DATE_COMPLETED = CAST(DATE_COMPLETED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_COMPLETED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c429';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_TASK_PLAN 
			SET NEXT_ESC_DATE = CAST(NEXT_ESC_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NEXT_ESC_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c430';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_TASK_PLAN_HIST 
			SET DATE_INSPECTED = CAST(DATE_INSPECTED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_INSPECTED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c431';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_TASK_PLAN_HIST 
			SET NEXT_ESC_DATE = CAST(NEXT_ESC_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NEXT_ESC_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c432';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_TASK_PLAN_TEMPLATE_UPPER 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c433';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_TEST_DATA_POPUP 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c434';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_TASK_CODE 
			SET DATE_REVISED = CAST(DATE_REVISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REVISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c435';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_TASK_PLAN_HIST 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c436';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_TRACE_POPUP_DETAIL 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c437';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_TROUBLESHOOT_POPUP_DETAIL 
			SET DATE_MODIFIED_TROUBLE = CAST(DATE_MODIFIED_TROUBLE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED_TROUBLE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c438';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_TROUBLESHOOT_POPUP_HEADER 
			SET DATE_INSPECTED = CAST(DATE_INSPECTED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_INSPECTED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c439';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_TROUBLESHOOT_POPUP_DETAIL 
			SET DATE_MODIFIED_REMOVAL = CAST(DATE_MODIFIED_REMOVAL AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED_REMOVAL IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c440';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_TROUBLESHOOT_POPUP_HEADER 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c441';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_TRACE_POPUP_HEADER 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c442';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_TYP_DIS_CD_REL 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c443';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_GENERIC_POP2 
			SET USER_DATE_7 = CAST(USER_DATE_7 AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE USER_DATE_7 IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c444';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_TYPE_HIST 
			SET REV_DATE = CAST(REV_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE REV_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c445';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_TYPE_CC_CD_REL 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c446';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_TYPE 
			SET REV_DATE = CAST(REV_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE REV_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c447';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_TYP_DEF_CD_REL 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c448';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_TYPE_TASK_PLAN_TEMPLATE 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c449';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NC_TYPE_RPT_TYPE_REL 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c450';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NCLINE_C 
			SET NDATE = CAST(NDATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NDATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c451';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NCLINE_C_HIST 
			SET NDATE = CAST(NDATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NDATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c452';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NCLINE_CLS_HIST 
			SET NDATE = CAST(NDATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NDATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c453';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NCLINE_D 
			SET NDATE = CAST(NDATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NDATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c454';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NCLINE_CLS 
			SET NDATE = CAST(NDATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NDATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c455';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NCLINE_D_HIST 
			SET NDATE = CAST(NDATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NDATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c456';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NCM_TRIAGE_POPUP 
			SET NCM_DATE_CREATED = CAST(NCM_DATE_CREATED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NCM_DATE_CREATED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c457';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NCM_TRIAGE_POPUP 
			SET TRIAGE_COMPLETION_DATE = CAST(TRIAGE_COMPLETION_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE TRIAGE_COMPLETION_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c458';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NCLINE 
			SET NDATE = CAST(NDATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NDATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c459';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NCLINE_HIST 
			SET NDATE = CAST(NDATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NDATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903c460';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NCM_TRIAGE_POPUP 
			SET DATE_MODIFIED = CAST(DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;





	  -- ----------------------------------------------------------------------
	  -- This EXECUTE MUST be here to prevent this batch from running again
	  -- ----------------------------------------------------------------------
	  update_end_step(filename);
	  commit;
	  
    end;
  End if;
END;
/

Exit;
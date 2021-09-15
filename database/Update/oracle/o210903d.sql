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
  filename := 'o210903d';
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

    currentfilename := 'o210903d1';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NCM_TRIAGE_POPUP_HIST 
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

    currentfilename := 'o210903d2';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NCM_TRIAGE_POPUP_HIST 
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

    currentfilename := 'o210903d3';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NCM_TRIAGE_POPUP_HIST 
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

    currentfilename := 'o210903d4';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NONCONFORM 
			SET NC_DATE_CREAT = CAST(NC_DATE_CREAT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NC_DATE_CREAT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d5';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NONCONFORM 
			SET NC_DATE_PRE = CAST(NC_DATE_PRE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NC_DATE_PRE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d6';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NONCONFORM 
			SET NC_DATE_APPR = CAST(NC_DATE_APPR AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NC_DATE_APPR IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d7';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NONCONFORM 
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

    currentfilename := 'o210903d8';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NONCONFORM 
			SET NC_DATE_CLS = CAST(NC_DATE_CLS AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NC_DATE_CLS IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d9';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NONCONFORM 
			SET NC_DATE_CCA = CAST(NC_DATE_CCA AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NC_DATE_CCA IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d10';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NONCONFORM 
			SET DATE_CHECKED_IN = CAST(DATE_CHECKED_IN AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_CHECKED_IN IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d11';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NONCONFORM 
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

    currentfilename := 'o210903d12';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NONCONFORM 
			SET NC_DATE_DIS = CAST(NC_DATE_DIS AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NC_DATE_DIS IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d13';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NONCONFORM 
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

    currentfilename := 'o210903d14';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NONCONFORM_HIST 
			SET NC_DATE_DIS = CAST(NC_DATE_DIS AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NC_DATE_DIS IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d15';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NONCONFORM_HIST 
			SET NC_DATE_CREAT = CAST(NC_DATE_CREAT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NC_DATE_CREAT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d16';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NONCONFORM_HIST 
			SET NC_DATE_CLS = CAST(NC_DATE_CLS AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NC_DATE_CLS IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d17';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NONCONFORM_HIST 
			SET NC_DATE_APPR = CAST(NC_DATE_APPR AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NC_DATE_APPR IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d18';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NONCONFORM_HIST 
			SET NC_DATE_CCA = CAST(NC_DATE_CCA AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NC_DATE_CCA IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d19';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NONCONFORM_HIST 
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

    currentfilename := 'o210903d20';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NONCONFORM_HIST 
			SET NC_DATE_PRE = CAST(NC_DATE_PRE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NC_DATE_PRE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d21';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NONCONFORM 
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

    currentfilename := 'o210903d22';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NONCONFORM 
			SET DATE_CHECKED_OUT = CAST(DATE_CHECKED_OUT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_CHECKED_OUT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d23';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NONCONFORM_HIST 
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

    currentfilename := 'o210903d24';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE OLD_IP_CURR_AUTO_LEVEL 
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

    currentfilename := 'o210903d25';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE OLD_IP_CURR_AUTO_LEVEL 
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

    currentfilename := 'o210903d26';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NONCONFORM_HIST 
			SET DATE_CHECKED_IN = CAST(DATE_CHECKED_IN AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_CHECKED_IN IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d27';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NONCONFORM_HIST 
			SET DATE_CHECKED_OUT = CAST(DATE_CHECKED_OUT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_CHECKED_OUT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d28';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE OLD_IP_CURR_AUTO_LEVEL 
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

    currentfilename := 'o210903d29';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NONCONFORM_HIST 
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

    currentfilename := 'o210903d30';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE OLD_IP_CURR_AUTO_LEVEL 
			SET Z14_CHNG_DATE = CAST(Z14_CHNG_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE Z14_CHNG_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d31';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE OLD_IP_CURR_AUTO_LEVEL 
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

    currentfilename := 'o210903d32';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE OLD_IP_CURR_AUTO_LEVEL 
			SET Z14_CHNG_EVENT = CAST(Z14_CHNG_EVENT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE Z14_CHNG_EVENT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d33';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE NONCONFORM_HIST 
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

    currentfilename := 'o210903d34';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE OLD_IP_SAMP_HIST 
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

    currentfilename := 'o210903d35';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE OLD_IP_SAMP_HIST 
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

    currentfilename := 'o210903d36';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE OLD_IP_SAMP_HIST 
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

    currentfilename := 'o210903d37';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE OLD_IP_SAMP_HIST 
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

    currentfilename := 'o210903d38';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE OLD_IP_SAMP_HIST 
			SET Z14_CHNG_EVENT = CAST(Z14_CHNG_EVENT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE Z14_CHNG_EVENT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d39';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE OLD_RI_MASTER 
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

    currentfilename := 'o210903d40';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE OLD_IP_SAMP_HIST 
			SET Z14_CHNG_DATE = CAST(Z14_CHNG_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE Z14_CHNG_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d41';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE OLD_RI_MASTER 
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

    currentfilename := 'o210903d42';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE OLD_RI_MASTER 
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

    currentfilename := 'o210903d43';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE OLD_RI_MASTER 
			SET Z14_CHNG_DATE = CAST(Z14_CHNG_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE Z14_CHNG_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d44';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE OLD_RI_MASTER 
			SET Z14_CHNG_EVENT = CAST(Z14_CHNG_EVENT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE Z14_CHNG_EVENT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d45';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE OLD_RI_MASTER 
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

    currentfilename := 'o210903d46';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE OLD_RI_MASTER 
			SET FRST_RCPT_DATE_MOD = CAST(FRST_RCPT_DATE_MOD AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE FRST_RCPT_DATE_MOD IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d47';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE OLD_RI_PO_DISTRIBUTIONS 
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

    currentfilename := 'o210903d48';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE OLD_RI_SAMP_HIST 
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

    currentfilename := 'o210903d49';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE OLD_RI_MASTER 
			SET SKIP_DATE_MOD = CAST(SKIP_DATE_MOD AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SKIP_DATE_MOD IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d50';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE OLD_RI_SAMP_HIST 
			SET Z14_CHNG_DATE = CAST(Z14_CHNG_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE Z14_CHNG_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d51';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE POPUP_MIGRATION_STATUS 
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

    currentfilename := 'o210903d52';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE OLD_RI_SAMP_HIST 
			SET Z14_CHNG_EVENT = CAST(Z14_CHNG_EVENT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE Z14_CHNG_EVENT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d53';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE Q_SAVED_MACHINE 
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

    currentfilename := 'o210903d54';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_ATTACH_HIST 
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

    currentfilename := 'o210903d55';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE Q_SAVED_QUERY_SEC_GRP_REL 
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

    currentfilename := 'o210903d56';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_CLAUSE_TO_CRIT_EXT 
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

    currentfilename := 'o210903d57';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_COMM_CRIT 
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

    currentfilename := 'o210903d58';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_COMM_CRIT 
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

    currentfilename := 'o210903d59';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_COMM_CRIT_HIST 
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

    currentfilename := 'o210903d60';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE OP_TIME_LAPSE_BATCH_REL 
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

    currentfilename := 'o210903d61';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_COMM_TO_CRIT_EXT 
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

    currentfilename := 'o210903d62';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_COMM_CRIT_HIST 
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

    currentfilename := 'o210903d63';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_CUSTOM_DATA 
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

    currentfilename := 'o210903d64';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_CRITERIA 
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

    currentfilename := 'o210903d65';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_CRITERIA 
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

    currentfilename := 'o210903d66';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_CRITERIA 
			SET DATE_NEXT_LOAD = CAST(DATE_NEXT_LOAD AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_NEXT_LOAD IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d67';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_CUSTOM_DATA 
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

    currentfilename := 'o210903d68';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_FIRST_ARTICLE 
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

    currentfilename := 'o210903d69';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_FIRST_ARTICLE 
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

    currentfilename := 'o210903d70';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_CRITERIA 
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

    currentfilename := 'o210903d71';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_FIRST_ARTICLE 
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

    currentfilename := 'o210903d72';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_FIRST_ARTICLE_AUDIT 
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

    currentfilename := 'o210903d73';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_FIRST_ARTICLE_AUDIT 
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

    currentfilename := 'o210903d74';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_FIRST_RCPT_HIST 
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

    currentfilename := 'o210903d75';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_FIRST_ARTICLE_AUDIT 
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

    currentfilename := 'o210903d76';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_FIRST_RCPT_HIST 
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

    currentfilename := 'o210903d77';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_LOG 
			SET DATE_REC = CAST(DATE_REC AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REC IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d78';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_MASTER 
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

    currentfilename := 'o210903d79';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_MASTER 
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

    currentfilename := 'o210903d80';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_MASTER 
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

    currentfilename := 'o210903d81';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_MASTER 
			SET SKIP_DATE_MOD = CAST(SKIP_DATE_MOD AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SKIP_DATE_MOD IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d82';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_MASTER 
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

    currentfilename := 'o210903d83';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_NUM_CUST_DATA_CALC_HIST 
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

    currentfilename := 'o210903d84';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_NUM_RESULT 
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

    currentfilename := 'o210903d85';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_MASTER 
			SET FRST_RCPT_DATE_MOD = CAST(FRST_RCPT_DATE_MOD AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE FRST_RCPT_DATE_MOD IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d86';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_PO_DISTRIBUTIONS 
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

    currentfilename := 'o210903d87';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_PGRP_TO_CRIT_EXT 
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

    currentfilename := 'o210903d88';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_PO_LINE_ITEM 
			SET DATE_ORG_PROMISED = CAST(DATE_ORG_PROMISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_ORG_PROMISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d89';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_PO_LINE_ITEM 
			SET SCHEDULE_DATE = CAST(SCHEDULE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SCHEDULE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d90';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_PO_LINE_ITEM 
			SET PROCESS_DATE = CAST(PROCESS_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d91';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_PO_LINE_ITEM 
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

    currentfilename := 'o210903d92';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_PO_LINE_ITEM 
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

    currentfilename := 'o210903d93';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_PO_LINE_ITEM_AUDIT 
			SET SCHEDULE_DATE = CAST(SCHEDULE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SCHEDULE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d94';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_PO_LINE_ITEM_AUDIT 
			SET DATE_ORG_PROMISED = CAST(DATE_ORG_PROMISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_ORG_PROMISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d95';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_PO_LINE_ITEM_AUDIT 
			SET PROCESS_DATE = CAST(PROCESS_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d96';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_PO_LINE_ITEM_AUDIT 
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

    currentfilename := 'o210903d97';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_PO_LINE_ITEM_AUDIT 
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

    currentfilename := 'o210903d98';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_PO_LINE_SHIPMENT 
			SET SCHEDULE_DATE = CAST(SCHEDULE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SCHEDULE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d99';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_PO_LINE_SHIPMENT 
			SET DATE_ORG_PROMISED = CAST(DATE_ORG_PROMISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_ORG_PROMISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d100';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_PO_LINE_SHIPMENT 
			SET DATE_MRP_NEEDED = CAST(DATE_MRP_NEEDED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MRP_NEEDED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d101';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_RECORD 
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

    currentfilename := 'o210903d102';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_PRIORITY 
			SET DATE_ADDED = CAST(DATE_ADDED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_ADDED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d103';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_RECORD 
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

    currentfilename := 'o210903d104';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_PRIORITY 
			SET EDIT_DATE = CAST(EDIT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE EDIT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d105';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_RECORD 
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

    currentfilename := 'o210903d106';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_RECORD 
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

    currentfilename := 'o210903d107';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_RECORD 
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

    currentfilename := 'o210903d108';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_RECORD 
			SET SRC_DATE_INSERTED = CAST(SRC_DATE_INSERTED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SRC_DATE_INSERTED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d109';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_RECORD 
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

    currentfilename := 'o210903d110';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_RECORD 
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

    currentfilename := 'o210903d111';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_RECORD_AUDIT 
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

    currentfilename := 'o210903d112';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_RECORD_AUDIT 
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

    currentfilename := 'o210903d113';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_RECORD_AUDIT 
			SET SRC_DATE_INSERTED = CAST(SRC_DATE_INSERTED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SRC_DATE_INSERTED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d114';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_RECORD_AUDIT 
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

    currentfilename := 'o210903d115';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_RECORD_AUDIT 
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

    currentfilename := 'o210903d116';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_RECORD_AUDIT 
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

    currentfilename := 'o210903d117';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_RESULT_AUDIT 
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

    currentfilename := 'o210903d118';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_RESULT 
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

    currentfilename := 'o210903d119';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_RESULT_TOOL_USAGE 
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

    currentfilename := 'o210903d120';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_RESULT_TOOL_USAGE_HIST 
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

    currentfilename := 'o210903d121';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_RECORD_AUDIT 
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

    currentfilename := 'o210903d122';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_SAMP_LEVEL 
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

    currentfilename := 'o210903d123';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_SAMP_LEVEL 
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

    currentfilename := 'o210903d124';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_SAMP_OVERRIDE 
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

    currentfilename := 'o210903d125';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_SAMP_OVERRIDE 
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

    currentfilename := 'o210903d126';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_SAMP_OVERRIDE_AUDIT 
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

    currentfilename := 'o210903d127';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_SAMP_LEVEL_HIST 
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

    currentfilename := 'o210903d128';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_SAMP_OVERRIDE_AUDIT 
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

    currentfilename := 'o210903d129';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_SETUP 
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

    currentfilename := 'o210903d130';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_SETUP 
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

    currentfilename := 'o210903d131';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_SKILLS_TO_EMP 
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

    currentfilename := 'o210903d132';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_SKILLS_TO_EMP_HIST 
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

    currentfilename := 'o210903d133';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_SKILLS_TO_EMP 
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

    currentfilename := 'o210903d134';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_SKILLS_TO_EMP_HIST 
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

    currentfilename := 'o210903d135';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_SKILLS_TO_EMP_HIST 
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

    currentfilename := 'o210903d136';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_SAMP_LEVEL_HIST 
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

    currentfilename := 'o210903d137';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_SKILLS_TO_EMP_HIST 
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

    currentfilename := 'o210903d138';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_SKILLS_TO_EMP 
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

    currentfilename := 'o210903d139';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_SKILLS_TO_EMP 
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

    currentfilename := 'o210903d140';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_SKIP_LOT_HIST 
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

    currentfilename := 'o210903d141';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_SUB_TIER_ASSO_AUDIT 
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

    currentfilename := 'o210903d142';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_SRC_RESULT 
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

    currentfilename := 'o210903d143';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_SRC_RESULT_AUDIT 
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

    currentfilename := 'o210903d144';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_SUB_TIER_ASSOCIATION 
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

    currentfilename := 'o210903d145';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_SKIP_LOT_HIST 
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

    currentfilename := 'o210903d146';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_TIME 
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

    currentfilename := 'o210903d147';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_TIME 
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

    currentfilename := 'o210903d148';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_TRANSACT 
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

    currentfilename := 'o210903d149';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_TRANSACT_HIST 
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

    currentfilename := 'o210903d150';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_TRANSACT 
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

    currentfilename := 'o210903d151';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_TRANSACT 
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

    currentfilename := 'o210903d152';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_TRANSACT_HIST 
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

    currentfilename := 'o210903d153';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE RI_TRANSACT_HIST 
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

    currentfilename := 'o210903d154';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SERVICE_REG 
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

    currentfilename := 'o210903d155';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SERVICE_REG 
			SET UPDATED = CAST(UPDATED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE UPDATED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d156';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SFE_BATCH_RECORDS 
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

    currentfilename := 'o210903d157';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SFE_BATCH_RECORDS_HIST 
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

    currentfilename := 'o210903d158';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SFE_CLOCK 
			SET CLOCK_IN_OUT_TIME = CAST(CLOCK_IN_OUT_TIME AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CLOCK_IN_OUT_TIME IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d159';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SFE_BATCH_TO_SERIAL_NUMS 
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

    currentfilename := 'o210903d160';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SFE_MACHINE_DEFAULTS_AUDIT 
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

    currentfilename := 'o210903d161';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SFE_MACHINE_DEFAULTS 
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

    currentfilename := 'o210903d162';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SFE_PRIORITY 
			SET DATE_ADDED = CAST(DATE_ADDED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_ADDED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d163';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SFE_PRIORITY 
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

    currentfilename := 'o210903d164';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SFE_USER_DEFAULTS 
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

    currentfilename := 'o210903d165';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SFE_USER_DEFAULTS_AUDIT 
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

    currentfilename := 'o210903d166';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SFE_WITNESS_TRANS 
			SET DATE_WITNESSED = CAST(DATE_WITNESSED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_WITNESSED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d167';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SFE_WORK_ORDER_GROUPS 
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

    currentfilename := 'o210903d168';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SFE_WORK_ORDER_GROUPS 
			SET STOP_DATE_TIME = CAST(STOP_DATE_TIME AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE STOP_DATE_TIME IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d169';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SFE_WORK_ORDER_GROUPS_HIST 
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

    currentfilename := 'o210903d170';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SFE_WORK_ORDER_GROUPS 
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

    currentfilename := 'o210903d171';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SFE_WORK_ORDER_GROUPS_HIST 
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

    currentfilename := 'o210903d172';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SFE_WORK_ORDER_GROUPS_HIST 
			SET STOP_DATE_TIME = CAST(STOP_DATE_TIME AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE STOP_DATE_TIME IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d173';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_ATTACH_HIST 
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

    currentfilename := 'o210903d174';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_ASSET_CUSTOM_DATA 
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

    currentfilename := 'o210903d175';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_BOM_LOWER 
			SET LL_EFFECT_START_DATE = CAST(LL_EFFECT_START_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LL_EFFECT_START_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d176';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_BOM_UPPER 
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

    currentfilename := 'o210903d177';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_BOM_LOWER 
			SET LL_COMPONENT_RELEASE_DATE = CAST(LL_COMPONENT_RELEASE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LL_COMPONENT_RELEASE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d178';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_BOM_UPPER 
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

    currentfilename := 'o210903d179';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_CUST_DATA_CALC_HIST 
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

    currentfilename := 'o210903d180';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_CUSTOM_DATA 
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

    currentfilename := 'o210903d181';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_CUSTOM_DATA 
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

    currentfilename := 'o210903d182';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_CUSTOM_DATA 
			SET START_TIME = CAST(START_TIME AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE START_TIME IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d183';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_CUSTOM_DATA 
			SET END_TIME = CAST(END_TIME AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE END_TIME IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d184';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_HRS_TEMPLATE 
			SET SCHED_DATE = CAST(SCHED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SCHED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d185';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_LOWER_LEVEL 
			SET LL_EFFECT_START_DATE = CAST(LL_EFFECT_START_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LL_EFFECT_START_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d186';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_LOWER_LEVEL 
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

    currentfilename := 'o210903d187';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_SCHEDULE 
			SET SCHED_DATE = CAST(SCHED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SCHED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d188';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_SETUP 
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

    currentfilename := 'o210903d189';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_SKILLS_TO_EMP 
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

    currentfilename := 'o210903d190';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_SKILLS_TO_EMP 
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

    currentfilename := 'o210903d191';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_SKILLS_TO_EMP 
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

    currentfilename := 'o210903d192';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_SKILLS_TO_EMP 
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

    currentfilename := 'o210903d193';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_SKILLS_TO_EMP_HIST 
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

    currentfilename := 'o210903d194';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_SKILLS_TO_EMP_HIST 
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

    currentfilename := 'o210903d195';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_SKILLS_TO_EMP_HIST 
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

    currentfilename := 'o210903d196';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_SKILLS_TO_EMP_HIST 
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

    currentfilename := 'o210903d197';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_SPEC_INST_REVIEW_HIST 
			SET DATE_ACKNOWLEDGED = CAST(DATE_ACKNOWLEDGED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_ACKNOWLEDGED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d198';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_SPEC_INSTRUCTIONS 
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

    currentfilename := 'o210903d199';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_BOM_LOWER 
			SET LL_EFFECT_END_DATE = CAST(LL_EFFECT_END_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LL_EFFECT_END_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d200';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_TRANS_CURR 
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

    currentfilename := 'o210903d201';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_TRANS_CURR 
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

    currentfilename := 'o210903d202';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_TRANS_CURR_AUDIT 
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

    currentfilename := 'o210903d203';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_TRANS_CURR_AUDIT 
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

    currentfilename := 'o210903d204';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_TRANS_CURR 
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

    currentfilename := 'o210903d205';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_TRANS_HIST 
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

    currentfilename := 'o210903d206';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_LOWER_LEVEL_EXT 
			SET SHELF_LIFE_EXPIRATION = CAST(SHELF_LIFE_EXPIRATION AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SHELF_LIFE_EXPIRATION IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d207';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_LOWER_LEVEL_EXT 
			SET SHELF_LIFE_WIP_EXPIRATION = CAST(SHELF_LIFE_WIP_EXPIRATION AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SHELF_LIFE_WIP_EXPIRATION IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d208';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_TRANS_HIST 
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

    currentfilename := 'o210903d209';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_TRANS_CURR_AUDIT 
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

    currentfilename := 'o210903d210';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_TRANS_HIST_AUDIT 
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

    currentfilename := 'o210903d211';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_TRANS_HIST_AUDIT 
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

    currentfilename := 'o210903d212';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_TRANS_HIST 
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

    currentfilename := 'o210903d213';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_TRANS_HIST_PART_MOD 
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

    currentfilename := 'o210903d214';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_TRANS_HIST_PART_MOD 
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

    currentfilename := 'o210903d215';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_TRANS_MATERIAL 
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

    currentfilename := 'o210903d216';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_TRANS_HIST_AUDIT 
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

    currentfilename := 'o210903d217';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_UPPER_LEVEL 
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

    currentfilename := 'o210903d218';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_UPPER_LEVEL 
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

    currentfilename := 'o210903d219';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_UPPER_LEVEL 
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

    currentfilename := 'o210903d220';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_WO_STAT 
			SET OPERATION_DUE_DATE = CAST(OPERATION_DUE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE OPERATION_DUE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d221';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_WAVE_PARAM 
			SET REVDATE = CAST(REVDATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE REVDATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d222';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPC_COMM_CRIT 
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

    currentfilename := 'o210903d223';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPC_COMM_CRIT_HIST 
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

    currentfilename := 'o210903d224';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPC_CRITERIA 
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

    currentfilename := 'o210903d225';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPC_CRITERIA_HIST 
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

    currentfilename := 'o210903d226';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPC_MACHINES 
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

    currentfilename := 'o210903d227';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPC_NUM_RESULT 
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

    currentfilename := 'o210903d228';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPC_SESSION 
			SET SESSION_DATE = CAST(SESSION_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SESSION_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d229';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_LOWER_LEVEL 
			SET DATE_QA_CONFIRMED = CAST(DATE_QA_CONFIRMED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_QA_CONFIRMED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d230';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPC_SETUP 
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

    currentfilename := 'o210903d231';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_LOWER_LEVEL 
			SET LL_EFFECT_END_DATE = CAST(LL_EFFECT_END_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LL_EFFECT_END_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d232';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPC_WECO_SETUP 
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

    currentfilename := 'o210903d233';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_AGING 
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

    currentfilename := 'o210903d234';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_AGING 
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

    currentfilename := 'o210903d235';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_ANALYSIS_HIST 
			SET REVISED_DATE = CAST(REVISED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE REVISED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d236';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_APPR 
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

    currentfilename := 'o210903d237';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_IDENTIFICATION 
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

    currentfilename := 'o210903d238';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_ATTACH_HIST 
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

    currentfilename := 'o210903d239';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_IDENTIFICATION 
			SET DATE_IDENTIFIED = CAST(DATE_IDENTIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_IDENTIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d240';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_IDENTIFICATION 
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

    currentfilename := 'o210903d241';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SN_LOWER_LEVEL 
			SET LL_COMPONENT_RELEASE_DATE = CAST(LL_COMPONENT_RELEASE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LL_COMPONENT_RELEASE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d242';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_ANALYSIS 
			SET REVISED_DATE = CAST(REVISED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE REVISED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d243';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_IDENTIFICATION 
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

    currentfilename := 'o210903d244';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_IDENTIFICATION 
			SET PROCESS_DATE_PROB = CAST(PROCESS_DATE_PROB AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_PROB IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d245';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_IDENTIFICATION 
			SET PROCESS_DATE_WAR = CAST(PROCESS_DATE_WAR AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_WAR IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d246';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_IDENTIFICATION 
			SET PROCESS_DATE_APPR = CAST(PROCESS_DATE_APPR AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_APPR IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d247';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_IDENTIFICATION 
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

    currentfilename := 'o210903d248';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_IDENTIFICATION 
			SET PROCESS_DATE_PROG = CAST(PROCESS_DATE_PROG AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_PROG IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d249';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_IDENTIFICATION 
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

    currentfilename := 'o210903d250';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_IDENTIFICATION 
			SET PROCESS_DATE_REL = CAST(PROCESS_DATE_REL AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_REL IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d251';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_IDENTIFICATION_HIST 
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

    currentfilename := 'o210903d252';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_IDENTIFICATION_HIST 
			SET DATE_IDENTIFIED = CAST(DATE_IDENTIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_IDENTIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d253';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_IDENTIFICATION_HIST 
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

    currentfilename := 'o210903d254';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_IDENTIFICATION_HIST 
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

    currentfilename := 'o210903d255';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_IDENTIFICATION 
			SET PROCESS_DATE_TEST = CAST(PROCESS_DATE_TEST AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_TEST IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d256';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_IDENTIFICATION_HIST 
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

    currentfilename := 'o210903d257';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_IDENTIFICATION_HIST 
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

    currentfilename := 'o210903d258';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_IDENTIFICATION_HIST 
			SET PROCESS_DATE_PROB = CAST(PROCESS_DATE_PROB AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_PROB IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d259';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_IDENTIFICATION_HIST 
			SET PROCESS_DATE_WAR = CAST(PROCESS_DATE_WAR AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_WAR IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d260';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_IDENTIFICATION_HIST 
			SET PROCESS_DATE_APPR = CAST(PROCESS_DATE_APPR AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_APPR IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d261';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_IDENTIFICATION_HIST 
			SET PROCESS_DATE_PROG = CAST(PROCESS_DATE_PROG AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_PROG IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d262';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_IDENTIFICATION_HIST 
			SET PROCESS_DATE_TEST = CAST(PROCESS_DATE_TEST AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_TEST IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d263';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_IDENTIFICATION_HIST 
			SET PROCESS_DATE_REL = CAST(PROCESS_DATE_REL AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_REL IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d264';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_PROBLEM_HIST 
			SET REVISED_DATE = CAST(REVISED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE REVISED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d265';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_PROGRAMMING 
			SET REVISED_DATE = CAST(REVISED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE REVISED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d266';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_PROBLEM 
			SET REVISED_DATE = CAST(REVISED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE REVISED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d267';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_RELEASE 
			SET RELEASE_SCHED_DATE = CAST(RELEASE_SCHED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE RELEASE_SCHED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d268';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_PROGRAMMING_HIST 
			SET REVISED_DATE = CAST(REVISED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE REVISED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d269';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_RELEASE 
			SET REVISED_DATE = CAST(REVISED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE REVISED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d270';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_RELEASE_HIST 
			SET RELEASE_SCHED_DATE = CAST(RELEASE_SCHED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE RELEASE_SCHED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d271';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_RELEASE_HIST 
			SET RELEASED_DATE = CAST(RELEASED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE RELEASED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d272';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_RELEASE_HIST 
			SET REVISED_DATE = CAST(REVISED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE REVISED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d273';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_RELEASE 
			SET RELEASED_DATE = CAST(RELEASED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE RELEASED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d274';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_TASK_PLAN 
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

    currentfilename := 'o210903d275';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_TASK_PLAN 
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

    currentfilename := 'o210903d276';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_TASK_PLAN_HIST 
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

    currentfilename := 'o210903d277';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_TASK_PLAN 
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

    currentfilename := 'o210903d278';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_TASK_PLAN_HIST 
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

    currentfilename := 'o210903d279';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_TEST_RESULTS 
			SET VERIFIED_DATE = CAST(VERIFIED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE VERIFIED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d280';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_TASK_PLAN_HIST 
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

    currentfilename := 'o210903d281';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_TEST_RESULTS 
			SET REVISED_DATE = CAST(REVISED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE REVISED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d282';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_TEST_RESULTS_HIST 
			SET VERIFIED_DATE = CAST(VERIFIED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE VERIFIED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d283';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_TYPE 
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

    currentfilename := 'o210903d284';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_TEST_RESULTS_HIST 
			SET REVISED_DATE = CAST(REVISED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE REVISED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d285';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SPR_TYPE_HIST 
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

    currentfilename := 'o210903d286';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SQL_UPDATE 
			SET STARTED = CAST(STARTED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE STARTED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d287';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SR_COMMODITY_STATUS 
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

    currentfilename := 'o210903d288';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SR_ATTACH_HIST 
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

    currentfilename := 'o210903d289';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SQL_UPDATE 
			SET COMPLETED = CAST(COMPLETED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE COMPLETED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d290';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SR_COMMODITY_STATUS 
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

    currentfilename := 'o210903d291';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SR_COMMODITY_STATUS_AUDIT 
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

    currentfilename := 'o210903d292';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SR_COMMODITY_STATUS_AUDIT 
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

    currentfilename := 'o210903d293';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SR_CUSTOM_DATA 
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

    currentfilename := 'o210903d294';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SR_LETTER_DISTRIBUTION 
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

    currentfilename := 'o210903d295';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SR_P_CODES_HIST 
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

    currentfilename := 'o210903d296';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SR_PART_NUMBER_STATUS 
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

    currentfilename := 'o210903d297';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SR_PART_NUMBER_STATUS 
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

    currentfilename := 'o210903d298';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SR_P_CODES 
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

    currentfilename := 'o210903d299';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SR_P_CODE_STATUS 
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

    currentfilename := 'o210903d300';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SR_PART_NUMBER_STATUS_AUDIT 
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

    currentfilename := 'o210903d301';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SR_PN_CERT 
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

    currentfilename := 'o210903d302';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SR_PART_NUMBER_STATUS_AUDIT 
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

    currentfilename := 'o210903d303';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SR_PN_CERT_AUDIT 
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

    currentfilename := 'o210903d304';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SR_QIC_CODES 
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

    currentfilename := 'o210903d305';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SR_QIC_RANKS 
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

    currentfilename := 'o210903d306';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SR_RECEIVER 
			SET DATE_ORG_PROMISED = CAST(DATE_ORG_PROMISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_ORG_PROMISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d307';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SR_RECEIVER 
			SET SCHEDULE_DATE = CAST(SCHEDULE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SCHEDULE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d308';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SR_QIC_RANKS_AUDIT 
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

    currentfilename := 'o210903d309';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SR_SETUP 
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

    currentfilename := 'o210903d310';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SR_STAT_CHANGE 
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

    currentfilename := 'o210903d311';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SR_SETUP_HIST 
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

    currentfilename := 'o210903d312';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SR_STAT_CHANGE_HIST 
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

    currentfilename := 'o210903d313';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SR_VALID_STATUS 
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

    currentfilename := 'o210903d314';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SR_VALID_STATUS 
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

    currentfilename := 'o210903d315';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SR_VENDOR_LETTER 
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

    currentfilename := 'o210903d316';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_ALT_ITEM 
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

    currentfilename := 'o210903d317';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE SR_VENDOR_TYPE 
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

    currentfilename := 'o210903d318';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_ASL 
			SET HOST_LAST_MODIFIED_DATE = CAST(HOST_LAST_MODIFIED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d319';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_ALT_ITEM 
			SET HOST_LAST_MODIFIED_DATE = CAST(HOST_LAST_MODIFIED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d320';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_ASL 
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

    currentfilename := 'o210903d321';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_ASL_STATUS 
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

    currentfilename := 'o210903d322';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_BOM_UPPER 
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

    currentfilename := 'o210903d323';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_ASL_STATUS 
			SET HOST_LAST_MODIFIED_DATE = CAST(HOST_LAST_MODIFIED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d324';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_BOM_LOWER 
			SET LL_EFFECT_START_DATE = CAST(LL_EFFECT_START_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LL_EFFECT_START_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d325';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_BOM_LOWER 
			SET LL_COMPONENT_RELEASE_DATE = CAST(LL_COMPONENT_RELEASE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LL_COMPONENT_RELEASE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d326';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_CLAUSE_CODE 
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

    currentfilename := 'o210903d327';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_CLAUSE_CODE 
			SET HOST_LAST_MODIFIED_DATE = CAST(HOST_LAST_MODIFIED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d328';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_COMM_CODE 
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

    currentfilename := 'o210903d329';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_CUSTOMER 
			SET HOST_LAST_MODIFIED_DATE = CAST(HOST_LAST_MODIFIED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d330';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_COMM_CODE 
			SET HOST_LAST_MODIFIED_DATE = CAST(HOST_LAST_MODIFIED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d331';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_DEPARTMENT 
			SET HOST_LAST_MODIFIED_DATE = CAST(HOST_LAST_MODIFIED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d332';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_DEPARTMENT 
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

    currentfilename := 'o210903d333';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_BOM_UPPER 
			SET HOST_LAST_MODIFIED_DATE = CAST(HOST_LAST_MODIFIED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d334';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_GAGE_MASTER 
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

    currentfilename := 'o210903d335';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_CUSTOMER 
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

    currentfilename := 'o210903d336';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_GAGE_MASTER 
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

    currentfilename := 'o210903d337';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_GT_CAL_RECORD 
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

    currentfilename := 'o210903d338';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_BOM_LOWER 
			SET LL_EFFECT_END_DATE = CAST(LL_EFFECT_END_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LL_EFFECT_END_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d339';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_GAGE_MASTER 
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

    currentfilename := 'o210903d340';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_GT_CAL_RECORD 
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

    currentfilename := 'o210903d341';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_GT_CAL_RESULT 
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

    currentfilename := 'o210903d342';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_GT_TST_STATION 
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

    currentfilename := 'o210903d343';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_INV_TRANSACTIONS 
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

    currentfilename := 'o210903d344';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_ITEM_MASTER 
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

    currentfilename := 'o210903d345';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_LOCATION_CODES 
			SET HOST_LAST_MODIFIED_DATE = CAST(HOST_LAST_MODIFIED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d346';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_ITEM_MASTER 
			SET HOST_LAST_MODIFIED_DATE = CAST(HOST_LAST_MODIFIED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d347';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_LOT_TRANSACTIONS 
			SET HOST_LAST_MODIFIED_DATE = CAST(HOST_LAST_MODIFIED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d348';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_LOT_TRANSACTIONS 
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

    currentfilename := 'o210903d349';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_NC_HEADER 
			SET NC_DATE_CREAT = CAST(NC_DATE_CREAT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NC_DATE_CREAT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d350';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_OPERATION 
			SET HOST_LAST_MODIFIED_DATE = CAST(HOST_LAST_MODIFIED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d351';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_NC_HEADER 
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

    currentfilename := 'o210903d352';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_PERSONNEL 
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

    currentfilename := 'o210903d353';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_PO_DISTRIBUTIONS 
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

    currentfilename := 'o210903d354';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_PO_DISTRIBUTIONS 
			SET HOST_LAST_MODIFIED_DATE = CAST(HOST_LAST_MODIFIED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d355';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_OPERATION 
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

    currentfilename := 'o210903d356';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_PO_LINE_ITEM 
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

    currentfilename := 'o210903d357';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_PO_LINE_ITEM_CLAUSE 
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

    currentfilename := 'o210903d358';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_PO_LINE_ITEM 
			SET DATE_MRP_NEEDED = CAST(DATE_MRP_NEEDED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MRP_NEEDED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d359';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_PO_LINE_ITEM 
			SET DATE_ORG_PROMISED = CAST(DATE_ORG_PROMISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_ORG_PROMISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d360';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_PO_LINE_ITEM_CLAUSE 
			SET HOST_LAST_MODIFIED_DATE = CAST(HOST_LAST_MODIFIED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d361';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_PO_LINE_ITEM 
			SET PROCESS_DATE = CAST(PROCESS_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d362';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_PO_LINE_ITEM 
			SET HOST_LAST_MODIFIED_DATE = CAST(HOST_LAST_MODIFIED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d363';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_PROJECT 
			SET HOST_LAST_MODIFIED_DATE = CAST(HOST_LAST_MODIFIED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d364';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_PO_LINE_ITEM 
			SET SCHEDULE_DATE = CAST(SCHEDULE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SCHEDULE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d365';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_PROJECT 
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

    currentfilename := 'o210903d366';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_RECEIVER 
			SET DATE_REC = CAST(DATE_REC AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REC IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d367';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_RECEIVER 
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

    currentfilename := 'o210903d368';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_RECEIVER_DATES 
			SET SCHEDULE_DATE = CAST(SCHEDULE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SCHEDULE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d369';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_RECEIVER 
			SET HOST_LAST_MODIFIED_DATE = CAST(HOST_LAST_MODIFIED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d370';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_RECEIVER_DATES 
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

    currentfilename := 'o210903d371';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_REPAIR_ORDER 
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

    currentfilename := 'o210903d372';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_RECEIVER_STOCK 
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

    currentfilename := 'o210903d373';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_REPAIR_ORDER 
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

    currentfilename := 'o210903d374';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_REPAIR_ORDER 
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

    currentfilename := 'o210903d375';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_REPAIR_ORDER 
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

    currentfilename := 'o210903d376';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_REPAIR_ORDER 
			SET HOST_LAST_MODIFIED_DATE = CAST(HOST_LAST_MODIFIED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d377';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_RECEIVER_DATES 
			SET DATE_ORG_PROMISED = CAST(DATE_ORG_PROMISED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_ORG_PROMISED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d378';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_ROUTE_CODE 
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

    currentfilename := 'o210903d379';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_ROUTE_CODE 
			SET HOST_LAST_MODIFIED_DATE = CAST(HOST_LAST_MODIFIED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d380';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_SN_CONFIG 
			SET LL_COMPONENT_RELEASE_DATE = CAST(LL_COMPONENT_RELEASE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LL_COMPONENT_RELEASE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d381';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_SN_CONFIG 
			SET LL_EFFECT_END_DATE = CAST(LL_EFFECT_END_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LL_EFFECT_END_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d382';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_ROUTE_CODE 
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

    currentfilename := 'o210903d383';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_SN_CONFIG 
			SET LL_EFFECT_START_DATE = CAST(LL_EFFECT_START_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LL_EFFECT_START_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d384';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_SN_CONFIG 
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

    currentfilename := 'o210903d385';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_SN_CONFIG 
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

    currentfilename := 'o210903d386';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_SN_CONFIG 
			SET LL_SHELF_LIFE_EXPIRATION = CAST(LL_SHELF_LIFE_EXPIRATION AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LL_SHELF_LIFE_EXPIRATION IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d387';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_SN_TRANSACTIONS 
			SET HOST_LAST_MODIFIED_DATE = CAST(HOST_LAST_MODIFIED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d388';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_SN_CONFIG 
			SET LL_SHELF_LIFE_WIP_EXPIRATION = CAST(LL_SHELF_LIFE_WIP_EXPIRATION AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LL_SHELF_LIFE_WIP_EXPIRATION IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d389';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_SERIAL_NUM 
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

    currentfilename := 'o210903d390';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_VENDOR 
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

    currentfilename := 'o210903d391';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_WO_PICK_LIST 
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

    currentfilename := 'o210903d392';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_VENDOR 
			SET HOST_LAST_MODIFIED_DATE = CAST(HOST_LAST_MODIFIED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d393';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_WORK_CENTER 
			SET HOST_LAST_MODIFIED_DATE = CAST(HOST_LAST_MODIFIED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d394';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_WORK_CENTER 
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

    currentfilename := 'o210903d395';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_WORK_ORDER 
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

    currentfilename := 'o210903d396';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_WORK_ORDER 
			SET HOST_LAST_MODIFIED_DATE = CAST(HOST_LAST_MODIFIED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d397';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_WO_PICK_LIST 
			SET HOST_LAST_MODIFIED_DATE = CAST(HOST_LAST_MODIFIED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d398';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_WORK_ORDER 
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

    currentfilename := 'o210903d399';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_SPECIFIC_CRITERIA 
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

    currentfilename := 'o210903d400';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_WORK_ORDER 
			SET JOB_DATE = CAST(JOB_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE JOB_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d401';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_WORK_ORDER_CUSTOMER 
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

    currentfilename := 'o210903d402';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_WORK_ORDER 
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

    currentfilename := 'o210903d403';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_WORK_ORDER_OPERATION_STEPS 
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

    currentfilename := 'o210903d404';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TCM_ALLOC_STAT 
			SET AUTHORED_AT = CAST(AUTHORED_AT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE AUTHORED_AT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d405';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_WORK_ORDER_ROUTE_HEADER 
			SET HOST_LAST_MODIFIED_DATE = CAST(HOST_LAST_MODIFIED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d406';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TCM_INV_STAT 
			SET AUTHORED_AT = CAST(AUTHORED_AT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE AUTHORED_AT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d407';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TCM_INVENTORY 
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

    currentfilename := 'o210903d408';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TCM_INVENTORY 
			SET SHELF_LIFE_EXPIRATION_DATE = CAST(SHELF_LIFE_EXPIRATION_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SHELF_LIFE_EXPIRATION_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d409';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TCM_INVENTORY 
			SET DATE_RECEIVER_COMPLETED = CAST(DATE_RECEIVER_COMPLETED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_RECEIVER_COMPLETED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d410';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TCM_INVENTORY 
			SET DATE_CONTAINER_OPENED = CAST(DATE_CONTAINER_OPENED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_CONTAINER_OPENED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d411';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TCM_INVENTORY 
			SET SHELF_LIFE_WIP_EXPIRATION_DATE = CAST(SHELF_LIFE_WIP_EXPIRATION_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SHELF_LIFE_WIP_EXPIRATION_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d412';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_WORK_ORDER_ROUTE_HEADER 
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

    currentfilename := 'o210903d413';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE STG_WORK_ORDER_CUSTOMER 
			SET HOST_LAST_MODIFIED_DATE = CAST(HOST_LAST_MODIFIED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE HOST_LAST_MODIFIED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d414';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TCM_INVENTORY_HIST 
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

    currentfilename := 'o210903d415';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TCM_INVENTORY_HIST 
			SET SHELF_LIFE_EXPIRATION_DATE = CAST(SHELF_LIFE_EXPIRATION_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SHELF_LIFE_EXPIRATION_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d416';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TCM_INVENTORY_HIST 
			SET DATE_RECEIVER_COMPLETED = CAST(DATE_RECEIVER_COMPLETED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_RECEIVER_COMPLETED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d417';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TCM_INVENTORY_HIST 
			SET SHELF_LIFE_WIP_EXPIRATION_DATE = CAST(SHELF_LIFE_WIP_EXPIRATION_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SHELF_LIFE_WIP_EXPIRATION_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d418';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TCM_INVENTORY_HIST 
			SET DATE_CONTAINER_OPENED = CAST(DATE_CONTAINER_OPENED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_CONTAINER_OPENED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d419';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TCM_SETUP 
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

    currentfilename := 'o210903d420';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TCM_INVENTORY_REQUALIFICATION 
			SET DATE_OF_REQUALIFICATION = CAST(DATE_OF_REQUALIFICATION AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_OF_REQUALIFICATION IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d421';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TCM_TRANSACTION 
			SET DATE_OF_INVENTORY = CAST(DATE_OF_INVENTORY AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_OF_INVENTORY IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d422';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TCM_TRANSACTION 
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

    currentfilename := 'o210903d423';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TCM_TRANSACTION 
			SET SHELF_LIFE_EXPIRATION_DATE = CAST(SHELF_LIFE_EXPIRATION_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SHELF_LIFE_EXPIRATION_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d424';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TCM_TRANSACTION 
			SET ROOM_TEMP_EXPIRATION = CAST(ROOM_TEMP_EXPIRATION AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE ROOM_TEMP_EXPIRATION IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d425';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TCM_TRANSACTION 
			SET DATE_RECEIVER_COMPLETED = CAST(DATE_RECEIVER_COMPLETED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_RECEIVER_COMPLETED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d426';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TCM_TRANSACTION 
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

    currentfilename := 'o210903d427';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TCM_TRANSACTION 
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

    currentfilename := 'o210903d428';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TCM_WO_RELATION 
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

    currentfilename := 'o210903d429';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TCM_WO_RELATION 
			SET JOB_DATE = CAST(JOB_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE JOB_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d430';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TCM_WO_RELATION 
			SET AUTHORED_AT = CAST(AUTHORED_AT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE AUTHORED_AT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d431';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_CLASS_SCHEDULE 
			SET DATE_ADDED = CAST(DATE_ADDED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_ADDED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d432';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_CLASS_SCHEDULE 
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

    currentfilename := 'o210903d433';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_CLASS_SCHEDULE 
			SET DATE_TESTED = CAST(DATE_TESTED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_TESTED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d434';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_CLASS_SCHEDULE 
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

    currentfilename := 'o210903d435';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_CLASS_SCHEDULE_HIST 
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

    currentfilename := 'o210903d436';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_CLASS_SCHEDULE_HIST 
			SET DATE_ADDED = CAST(DATE_ADDED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_ADDED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d437';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_CLASS_SCHEDULE_HIST 
			SET DATE_TESTED = CAST(DATE_TESTED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_TESTED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d438';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_CLASS_SCHEDULE_HIST 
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

    currentfilename := 'o210903d439';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_PERSONNEL 
			SET DATE_ASSIGNED = CAST(DATE_ASSIGNED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_ASSIGNED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d440';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_COURSE_TEMPLATES 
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

    currentfilename := 'o210903d441';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_JOB_CODE 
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

    currentfilename := 'o210903d442';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_PERSONNEL 
			SET DATE_HIRED = CAST(DATE_HIRED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_HIRED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d443';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_PERSONNEL 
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

    currentfilename := 'o210903d444';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_PERSONNEL 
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

    currentfilename := 'o210903d445';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_PERSONNEL_AUDIT 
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

    currentfilename := 'o210903d446';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_PERSONNEL_BUM 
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

    currentfilename := 'o210903d447';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_PERSONNEL_BUM_AUDIT 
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

    currentfilename := 'o210903d448';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_PERSONNEL_CLASS 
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

    currentfilename := 'o210903d449';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_PERSONNEL_TYPE 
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

    currentfilename := 'o210903d450';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_ROOM_SETUP 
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

    currentfilename := 'o210903d451';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_SETUP 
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

    currentfilename := 'o210903d452';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_SURVEY_FREQ 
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

    currentfilename := 'o210903d453';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_TRAINING_CLASS 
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

    currentfilename := 'o210903d454';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_TRAINING_CLASS_HIST 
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

    currentfilename := 'o210903d455';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_TRAINING_METHOD 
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

    currentfilename := 'o210903d456';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_TRAINING_TYPE 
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

    currentfilename := 'o210903d457';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_WORK_SHIFT 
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

    currentfilename := 'o210903d458';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE XFR 
			SET TIME_ENTERED = CAST(TIME_ENTERED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE TIME_ENTERED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d459';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE XFR 
			SET TIME_SENT = CAST(TIME_SENT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE TIME_SENT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d460';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE XFR 
			SET TIME_CONFIRMED = CAST(TIME_CONFIRMED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE TIME_CONFIRMED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d461';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_PERSONNEL_AUDIT 
			SET DATE_ASSIGNED = CAST(DATE_ASSIGNED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_ASSIGNED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903d462';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_PERSONNEL_AUDIT 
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

    currentfilename := 'o210903d463';
	res := update_begin_step(currentfilename, version);
	if res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE TM_PERSONNEL_AUDIT 
			SET DATE_HIRED = CAST(DATE_HIRED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_HIRED IS NOT NULL';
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
  END IF;
END;
/

Exit;

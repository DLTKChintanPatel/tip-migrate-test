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
  filename := 'o210903b';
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
		
    currentfilename := 'o210903b1';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AC_EXPORT_CLASSIFICATION 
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

    currentfilename := 'o210903b2';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AC_EXPORT_LICENSE 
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

    currentfilename := 'o210903b3';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AC_EXPORT_LICENSE_DETAIL 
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

    currentfilename := 'o210903b4';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AC_EXPORT_LICENSE_AUDIT 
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

    currentfilename := 'o210903b5';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AC_EXPORT_LICENSE_DETAIL_AUDIT 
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

    currentfilename := 'o210903b6';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AC_GT_ACCESS 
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

    currentfilename := 'o210903b7';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AC_ID_ASSOCIATION 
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

    currentfilename := 'o210903b8';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AC_ID_ASSOCIATION_AUDIT 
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

    currentfilename := 'o210903b9';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AC_ID_COUNTRY_CODE_REL 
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

    currentfilename := 'o210903b10';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AC_ID_COUNTRY_CODE_REL_AUDIT 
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

    currentfilename := 'o210903b11';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AC_ID_SECGRP_REL 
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

    currentfilename := 'o210903b12';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AC_ID_SECGRP_REL_AUDIT 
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

    currentfilename := 'o210903b13';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AC_ID_SUPPLIER_REL 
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

    currentfilename := 'o210903b14';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AC_ID_SUPPLIER_REL_AUDIT 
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

    currentfilename := 'o210903b15';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AC_IDS 
			SET PASSWORD_CHG_DATE = CAST(PASSWORD_CHG_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PASSWORD_CHG_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b16';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AC_IDS 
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

    currentfilename := 'o210903b17';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AC_IDS 
			SET LAST_LOGGED_IN_DATE = CAST(LAST_LOGGED_IN_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LAST_LOGGED_IN_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b18';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AC_IDS_AUDIT 
			SET PASSWORD_CHG_DATE = CAST(PASSWORD_CHG_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PASSWORD_CHG_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b19';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AC_IDS_AUDIT 
			SET LAST_LOGGED_IN_DATE = CAST(LAST_LOGGED_IN_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LAST_LOGGED_IN_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b20';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AC_IDS_AUDIT 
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

    currentfilename := 'o210903b21';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AC_IDS_BUM 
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

    currentfilename := 'o210903b22';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_ATTACH_HIST 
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

    currentfilename := 'o210903b23';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AC_PERSONNEL_TITLE 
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

    currentfilename := 'o210903b24';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AC_IDS_BUM_AUDIT 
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

    currentfilename := 'o210903b25';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_AUDIT_COST 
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

    currentfilename := 'o210903b26';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_AUDIT_TO_COMM 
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

    currentfilename := 'o210903b27';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_AUDIT_TO_CRIT 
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

    currentfilename := 'o210903b28';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_AUDIT_TO_CRIT_HIST 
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

    currentfilename := 'o210903b29';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_AUDIT_TO_PGRP 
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

    currentfilename := 'o210903b30';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_AUDIT_TO_PN 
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

    currentfilename := 'o210903b31';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_AUDIT_TO_PROC 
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

    currentfilename := 'o210903b32';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_CRITERIA 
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

    currentfilename := 'o210903b33';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_COMM_CRIT 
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

    currentfilename := 'o210903b34';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_COMM_TO_CRIT 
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

    currentfilename := 'o210903b35';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_COMM_TO_CRIT_HIST 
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

    currentfilename := 'o210903b36';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_CUSTOM_DATA 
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

    currentfilename := 'o210903b37';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_MARINE_LOCATION_POPUP 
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

    currentfilename := 'o210903b38';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_PF_CODES 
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

    currentfilename := 'o210903b39';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_PGRP_TO_CRIT 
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

    currentfilename := 'o210903b40';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_PGRP_TO_CRIT_HIST 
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

    currentfilename := 'o210903b41';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_OBJ_COMMENTS 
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

    currentfilename := 'o210903b42';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_PROCESS_TO_CRIT 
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

    currentfilename := 'o210903b43';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_PROCESS_TO_CRIT_HIST 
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

    currentfilename := 'o210903b44';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_RECORD 
			SET DATE_STARTED = CAST(DATE_STARTED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_STARTED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b45';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_RECORD 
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

    currentfilename := 'o210903b46';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_RECORD 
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

    currentfilename := 'o210903b47';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_RECORD_HIST 
			SET DATE_STARTED = CAST(DATE_STARTED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_STARTED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b48';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_RECORD_HIST 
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

    currentfilename := 'o210903b49';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_RECORD_HIST 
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

    currentfilename := 'o210903b50';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_RECORD_HIST 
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

    currentfilename := 'o210903b51';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_RECORD_HIST 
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

    currentfilename := 'o210903b52';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_RESULT 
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

    currentfilename := 'o210903b53';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_RESULT_HIST 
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

    currentfilename := 'o210903b54';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_SKILLS_TO_EMP 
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

    currentfilename := 'o210903b55';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_SKILLS_TO_EMP 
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

    currentfilename := 'o210903b56';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_SKILLS_TO_EMP 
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

    currentfilename := 'o210903b57';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_SKILLS_TO_EMP 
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

    currentfilename := 'o210903b58';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_SKILLS_TO_EMP_HIST 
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

    currentfilename := 'o210903b59';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_SKILLS_TO_EMP_HIST 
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

    currentfilename := 'o210903b60';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_SKILLS_TO_EMP_HIST 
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

    currentfilename := 'o210903b61';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AP_ARCHIVE_RECORDS 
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

    currentfilename := 'o210903b62';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_SKILLS_TO_EMP_HIST 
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

    currentfilename := 'o210903b63';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AM_TYPE 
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

    currentfilename := 'o210903b64';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AP_PURGE_RECORDS 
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

    currentfilename := 'o210903b65';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AP_PURGE_RECORDS 
			SET DATE_DESTROY = CAST(DATE_DESTROY AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_DESTROY IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b66';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AP_PURGE_RECORDS 
			SET DATE_SCHEDULED = CAST(DATE_SCHEDULED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_SCHEDULED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b67';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AP_ARCHIVE_RECORDS 
			SET REFERENCE_DATE = CAST(REFERENCE_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE REFERENCE_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b68';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_AGING 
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

    currentfilename := 'o210903b69';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE AP_PURGE_RECORDS 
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

    currentfilename := 'o210903b70';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_APPROVALS 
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

    currentfilename := 'o210903b71';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_APPR 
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

    currentfilename := 'o210903b72';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_CUSTOM_DATA 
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

    currentfilename := 'o210903b73';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_AGING 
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

    currentfilename := 'o210903b74';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_CUSTOM_DATA 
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

    currentfilename := 'o210903b75';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_CUSTOM_DATA 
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

    currentfilename := 'o210903b76';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_CUSTOM_DATA 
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

    currentfilename := 'o210903b77';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_RECORD 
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

    currentfilename := 'o210903b78';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_RECORD 
			SET APQ_EXTENSION = CAST(APQ_EXTENSION AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE APQ_EXTENSION IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b79';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_RECORD 
			SET DATE_RISK_COMPLETED = CAST(DATE_RISK_COMPLETED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_RISK_COMPLETED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b80';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_RECORD 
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

    currentfilename := 'o210903b81';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_RECORD 
			SET APQ_DATE_CREAT = CAST(APQ_DATE_CREAT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE APQ_DATE_CREAT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b82';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_RECORD 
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

    currentfilename := 'o210903b83';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_RECORD 
			SET PROCESS_DATE_WP = CAST(PROCESS_DATE_WP AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_WP IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b84';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_RECORD_HIST 
			SET APQ_DATE_CREAT = CAST(APQ_DATE_CREAT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE APQ_DATE_CREAT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b85';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_RECORD_HIST 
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

    currentfilename := 'o210903b86';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_RECORD_HIST 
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

    currentfilename := 'o210903b87';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_RECORD_HIST 
			SET APQ_EXTENSION = CAST(APQ_EXTENSION AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE APQ_EXTENSION IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b88';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_RECORD 
			SET PROCESS_DATE_CLS = CAST(PROCESS_DATE_CLS AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_CLS IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b89';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_RECORD_HIST 
			SET DATE_RISK_COMPLETED = CAST(DATE_RISK_COMPLETED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_RISK_COMPLETED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b90';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_RECORD_HIST 
			SET PROCESS_DATE_WP = CAST(PROCESS_DATE_WP AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_WP IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b91';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_RECORD_HIST 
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

    currentfilename := 'o210903b92';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_RECORD_HIST 
			SET PROCESS_DATE_CLS = CAST(PROCESS_DATE_CLS AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_CLS IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b93';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_RECORD 
			SET PROCESS_DATE_WCL = CAST(PROCESS_DATE_WCL AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_WCL IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b94';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_RECORD_HIST 
			SET PROCESS_DATE_WCL = CAST(PROCESS_DATE_WCL AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_WCL IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b95';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_SUBSCRIPTION_RELATION 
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

    currentfilename := 'o210903b96';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_TASK_PLAN 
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

    currentfilename := 'o210903b97';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_TASK_PLAN 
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

    currentfilename := 'o210903b98';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_TASK_PLAN 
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

    currentfilename := 'o210903b99';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_TASK_PLAN 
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

    currentfilename := 'o210903b100';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_TASK_PLAN 
			SET SCHEDULED_START_DATE = CAST(SCHEDULED_START_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SCHEDULED_START_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b101';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_TASK_PLAN_HIST 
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

    currentfilename := 'o210903b102';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_TASK_PLAN_HIST 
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

    currentfilename := 'o210903b103';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_TASK_PLAN_HIST 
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

    currentfilename := 'o210903b104';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_TASK_PLAN_HIST 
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

    currentfilename := 'o210903b105';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_TASK_PLAN_HIST 
			SET SCHEDULED_START_DATE = CAST(SCHEDULED_START_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SCHEDULED_START_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b106';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_TYPE 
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

    currentfilename := 'o210903b107';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_TYPE 
			SET NEXT_RUN_DATE = CAST(NEXT_RUN_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NEXT_RUN_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b108';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_TYPE_HIST 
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

    currentfilename := 'o210903b109';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE APQ_TYPE_HIST 
			SET NEXT_RUN_DATE = CAST(NEXT_RUN_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NEXT_RUN_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b110';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_5WHY_POPUP_AUDIT 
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

    currentfilename := 'o210903b111';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_6M_POPUP 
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

    currentfilename := 'o210903b112';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_AGING 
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

    currentfilename := 'o210903b113';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_AGING 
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

    currentfilename := 'o210903b114';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_APPR 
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

    currentfilename := 'o210903b115';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_APPROVALS 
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

    currentfilename := 'o210903b116';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_5WHY_POPUP 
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

    currentfilename := 'o210903b117';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_ATTACH_HIST 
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

    currentfilename := 'o210903b118';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_CATEGORY 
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

    currentfilename := 'o210903b119';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_CLS_POPUP 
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

    currentfilename := 'o210903b120';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_CLS_POPUP 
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

    currentfilename := 'o210903b121';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_CLS_POPUP 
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

    currentfilename := 'o210903b122';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_CONCESSION_POPUP 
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

    currentfilename := 'o210903b123';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_CLS_POPUP 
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

    currentfilename := 'o210903b124';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_CONCESSION_POPUP 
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

    currentfilename := 'o210903b125';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_CONCLUSION_POPUP 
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

    currentfilename := 'o210903b126';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_CONCESSION_POPUP 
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

    currentfilename := 'o210903b127';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_BUYER_POPUP 
			SET SHORT_BY_DATE = CAST(SHORT_BY_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SHORT_BY_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b128';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_CONCLUSION_POPUP_HIST 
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

    currentfilename := 'o210903b129';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_ENVIRONMENT_POPUP 
			SET DATE_OF_BIRTH = CAST(DATE_OF_BIRTH AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_OF_BIRTH IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b130';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_CUSTOM_DATA 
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

    currentfilename := 'o210903b131';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_ENVIRONMENT_POPUP 
			SET DATE_OF_INCIDENT = CAST(DATE_OF_INCIDENT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_OF_INCIDENT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b132';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_ENVIRONMENT_WITNESS 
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

    currentfilename := 'o210903b133';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_FOLLOWUP_HIST 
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

    currentfilename := 'o210903b134';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_GENERIC_POP1 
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

    currentfilename := 'o210903b135';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_ENVIRONMENT_POPUP 
			SET DATE_REPORTED = CAST(DATE_REPORTED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REPORTED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b136';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_CUSTOM_DATA 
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

    currentfilename := 'o210903b137';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_GENERIC_POP2 
			SET DATE_FOUND = CAST(DATE_FOUND AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_FOUND IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b138';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_ENVIRONMENT_POPUP 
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

    currentfilename := 'o210903b139';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_GENERIC_POP2 
			SET DATE_RESP_CMPLT = CAST(DATE_RESP_CMPLT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_RESP_CMPLT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b140';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_GENERIC_POP2 
			SET DATE_FLWUP_CMPLT = CAST(DATE_FLWUP_CMPLT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_FLWUP_CMPLT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b141';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_GENERIC_POP2 
			SET DATE_ENG_APPROVAL = CAST(DATE_ENG_APPROVAL AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_ENG_APPROVAL IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b142';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_GENERIC_POP2 
			SET DATE_CUST_SUBMIT = CAST(DATE_CUST_SUBMIT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_CUST_SUBMIT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b143';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_GENERIC_POP2 
			SET DATE_DRAFT_SUBMIT = CAST(DATE_DRAFT_SUBMIT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_DRAFT_SUBMIT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b144';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_GENERIC_POP2 
			SET DATE_ADV_RELEASE = CAST(DATE_ADV_RELEASE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_ADV_RELEASE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b145';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_GENERIC_POP2 
			SET DATE_CUST_DISP = CAST(DATE_CUST_DISP AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_CUST_DISP IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b146';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_GENERIC_POP2 
			SET DATE_ATTACHMENT = CAST(DATE_ATTACHMENT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_ATTACHMENT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b147';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_GENERIC_POP2 
			SET CHANGE_DOC_START_DATE = CAST(CHANGE_DOC_START_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CHANGE_DOC_START_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b148';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_GENERIC_POP2 
			SET DATE_MFG_RELEASE = CAST(DATE_MFG_RELEASE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MFG_RELEASE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b149';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_GENERIC_POP2 
			SET DATE_CHNG_DOC_CMPLT = CAST(DATE_CHNG_DOC_CMPLT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_CHNG_DOC_CMPLT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b150';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_GENERIC_POP2 
			SET PLANNED_DATE_ENG_APPROVAL = CAST(PLANNED_DATE_ENG_APPROVAL AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PLANNED_DATE_ENG_APPROVAL IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b151';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_MARINE_LOCATION_POPUP 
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

    currentfilename := 'o210903b152';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_HUMAN_FACTOR_CATEGORY 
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

    currentfilename := 'o210903b153';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_GENERIC_POP2 
			SET DATE_REQ_RELEASE = CAST(DATE_REQ_RELEASE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_REQ_RELEASE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b154';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_POPUP_CA 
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

    currentfilename := 'o210903b155';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_SUPREC_POP_HEADER 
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

    currentfilename := 'o210903b156';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_SUPREC_POP_DETAIL 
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

    currentfilename := 'o210903b157';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_SUPREC_POP_HEADER_AUDIT 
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

    currentfilename := 'o210903b158';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_TASK_PLAN 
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

    currentfilename := 'o210903b159';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_SUBSCRIPTION_RELATION 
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

    currentfilename := 'o210903b160';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_SUPREC_POP_DETAIL_AUDIT 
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

    currentfilename := 'o210903b161';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_TASK_PLAN_HIST 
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

    currentfilename := 'o210903b162';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_TASK_PLAN 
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

    currentfilename := 'o210903b163';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_TYPE 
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

    currentfilename := 'o210903b164';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_TASK_PLAN_HIST 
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

    currentfilename := 'o210903b165';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CA_TYPE_HIST 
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

    currentfilename := 'o210903b166';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CALINE_CA_CO 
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

    currentfilename := 'o210903b167';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CALINE_CA_CO_HIST 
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

    currentfilename := 'o210903b168';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CALINE_CLS 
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

    currentfilename := 'o210903b169';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CALINE_CLS_HIST 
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

    currentfilename := 'o210903b170';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CALINE_CLS 
			SET DATE_TEAM_RECOGNIZED = CAST(DATE_TEAM_RECOGNIZED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_TEAM_RECOGNIZED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b171';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CALINE_CLS_HIST 
			SET DATE_TEAM_RECOGNIZED = CAST(DATE_TEAM_RECOGNIZED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_TEAM_RECOGNIZED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b172';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CALINE_D 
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

    currentfilename := 'o210903b173';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CALINE_D 
			SET DATE_ERA_COMPLETE = CAST(DATE_ERA_COMPLETE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_ERA_COMPLETE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b174';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CALINE_D 
			SET DATE_CONTAIN_COMPLETE = CAST(DATE_CONTAIN_COMPLETE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_CONTAIN_COMPLETE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b175';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CALINE_D 
			SET DATE_CONTAINMENT_DUE = CAST(DATE_CONTAINMENT_DUE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_CONTAINMENT_DUE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b176';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CALINE_D 
			SET DATE_RISK_COMPLETED = CAST(DATE_RISK_COMPLETED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_RISK_COMPLETED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b177';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CALINE_D_HIST 
			SET DATE_ERA_COMPLETE = CAST(DATE_ERA_COMPLETE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_ERA_COMPLETE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b178';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CALINE_D_HIST 
			SET DATE_CONTAIN_COMPLETE = CAST(DATE_CONTAIN_COMPLETE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_CONTAIN_COMPLETE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b179';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CALINE_D_HIST 
			SET DATE_CONTAINMENT_DUE = CAST(DATE_CONTAINMENT_DUE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_CONTAINMENT_DUE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b180';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CALINE_D_HIST 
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

    currentfilename := 'o210903b181';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CALINE_D_HIST 
			SET DATE_RISK_COMPLETED = CAST(DATE_RISK_COMPLETED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_RISK_COMPLETED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b182';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CFG_WORK_ORDERS_EXCLUSION 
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

    currentfilename := 'o210903b183';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_5WHY_POPUP 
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

    currentfilename := 'o210903b184';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_5WHY_POPUP_AUDIT 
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

    currentfilename := 'o210903b185';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_APPR 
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

    currentfilename := 'o210903b186';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_AGING 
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

    currentfilename := 'o210903b187';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_AGING 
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

    currentfilename := 'o210903b188';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_ATTACH_HIST 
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

    currentfilename := 'o210903b189';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_CCA 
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

    currentfilename := 'o210903b190';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_CCA_AUDIT 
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

    currentfilename := 'o210903b191';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_CLOSURE 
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

    currentfilename := 'o210903b192';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_CLOSURE_AUDIT 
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

    currentfilename := 'o210903b193';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_COMPLAINT 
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

    currentfilename := 'o210903b194';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_COMPLAINT_AUDIT 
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

    currentfilename := 'o210903b195';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_COMPLAINT_MED 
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

    currentfilename := 'o210903b196';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_COMPLAINT_MED_AUDIT 
			SET DATE_OF_IMPLANT = CAST(DATE_OF_IMPLANT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_OF_IMPLANT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b197';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_COMPLAINT_MED_AUDIT 
			SET DATE_OF_EXPLANT = CAST(DATE_OF_EXPLANT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_OF_EXPLANT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b198';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_COMPLAINT_MED_AUDIT 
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

    currentfilename := 'o210903b199';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_COMPLAINT_STD 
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

    currentfilename := 'o210903b200';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_COMPLAINT_STD_AUDIT 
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

    currentfilename := 'o210903b201';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_CONCLUSION_POPUP_HIST 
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

    currentfilename := 'o210903b202';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_CONCLUSION_POPUP 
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

    currentfilename := 'o210903b203';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_COST_WORK_TYPE 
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

    currentfilename := 'o210903b204';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_CUSTOM_DATA 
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

    currentfilename := 'o210903b205';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_CUSTOM_DATA 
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

    currentfilename := 'o210903b206';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_CUSTOMER_RETURN_POPUP 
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

    currentfilename := 'o210903b207';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_CUSTOMER_RETURN_POPUP_HIST 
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

    currentfilename := 'o210903b208';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_CUSTOMER_TYPE 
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

    currentfilename := 'o210903b209';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_DEVICE_HISTORY_POPUP 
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

    currentfilename := 'o210903b210';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_DEVICE_HISTORY_POPUP 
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

    currentfilename := 'o210903b211';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_DEVICE_HISTORY_POPUP 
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

    currentfilename := 'o210903b212';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_DEVICE_HISTORY_POPUP 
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

    currentfilename := 'o210903b213';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_DEVICE_HISTORY_POPUP_HIST 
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

    currentfilename := 'o210903b214';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_DEVICE_HISTORY_POPUP_HIST 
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

    currentfilename := 'o210903b215';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_DEVICE_HISTORY_POPUP_HIST 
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

    currentfilename := 'o210903b216';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_DEVICE_HISTORY_POPUP_HIST 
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

    currentfilename := 'o210903b217';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_ENVIRONMENT 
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

    currentfilename := 'o210903b218';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_EVALUATION 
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

    currentfilename := 'o210903b219';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_EVALUATION_AUDIT 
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

    currentfilename := 'o210903b220';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_EVALUATION_MED 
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

    currentfilename := 'o210903b221';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_EVALUATION_MED_AUDIT 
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

    currentfilename := 'o210903b222';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_EVALUATION_STD 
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

    currentfilename := 'o210903b223';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_EVALUATION_STD_AUDIT 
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

    currentfilename := 'o210903b224';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_EVENT_LOCATION 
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

    currentfilename := 'o210903b225';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IDENTIFICATION 
			SET CH_DATE_CREAT = CAST(CH_DATE_CREAT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CH_DATE_CREAT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b226';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IDENTIFICATION 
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

    currentfilename := 'o210903b227';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IDENTIFICATION 
			SET PROCESS_DATE_NEW = CAST(PROCESS_DATE_NEW AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_NEW IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b228';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IDENTIFICATION 
			SET CH_DATE_AWARE = CAST(CH_DATE_AWARE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CH_DATE_AWARE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b229';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IDENTIFICATION 
			SET PROCESS_DATE_WC = CAST(PROCESS_DATE_WC AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_WC IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b230';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IDENTIFICATION 
			SET PROCESS_DATE_WE = CAST(PROCESS_DATE_WE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_WE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b231';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IDENTIFICATION 
			SET PROCESS_DATE_WA = CAST(PROCESS_DATE_WA AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_WA IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b232';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IDENTIFICATION 
			SET PROCESS_DATE_WCA = CAST(PROCESS_DATE_WCA AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_WCA IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b233';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IDENTIFICATION 
			SET PROCESS_DATE_WCL = CAST(PROCESS_DATE_WCL AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_WCL IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b234';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IDENTIFICATION_AUDIT 
			SET CH_DATE_CREAT = CAST(CH_DATE_CREAT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CH_DATE_CREAT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b235';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IDENTIFICATION 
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

    currentfilename := 'o210903b236';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IDENTIFICATION_AUDIT 
			SET CH_DATE_AWARE = CAST(CH_DATE_AWARE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CH_DATE_AWARE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b237';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IDENTIFICATION_AUDIT 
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

    currentfilename := 'o210903b238';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IDENTIFICATION_AUDIT 
			SET PROCESS_DATE_NEW = CAST(PROCESS_DATE_NEW AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_NEW IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b239';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IDENTIFICATION_AUDIT 
			SET PROCESS_DATE_WC = CAST(PROCESS_DATE_WC AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_WC IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b240';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IDENTIFICATION_AUDIT 
			SET PROCESS_DATE_WE = CAST(PROCESS_DATE_WE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_WE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b241';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IDENTIFICATION_AUDIT 
			SET PROCESS_DATE_WA = CAST(PROCESS_DATE_WA AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_WA IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b242';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IDENTIFICATION_AUDIT 
			SET PROCESS_DATE_WCA = CAST(PROCESS_DATE_WCA AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_WCA IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b243';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IDENTIFICATION_AUDIT 
			SET PROCESS_DATE_WCL = CAST(PROCESS_DATE_WCL AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_WCL IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b244';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IDENTIFICATION_MED 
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

    currentfilename := 'o210903b245';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IDENTIFICATION_MED_AUDIT 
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

    currentfilename := 'o210903b246';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IDENTIFICATION_AUDIT 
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

    currentfilename := 'o210903b247';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IDENTIFICATION_STD 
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

    currentfilename := 'o210903b248';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IDENTIFICATION_STD_AUDIT 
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

    currentfilename := 'o210903b249';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IMPLANT_REPORT_TYPE_POPUP 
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

    currentfilename := 'o210903b250';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IMPLANT_REPORT_TYPE_POPUP 
			SET EU_MDV_DATE_REPORTABLE = CAST(EU_MDV_DATE_REPORTABLE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE EU_MDV_DATE_REPORTABLE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b251';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IMPLANT_REPORT_TYPE_POPUP 
			SET US_FDA_DATE_REPORTABLE = CAST(US_FDA_DATE_REPORTABLE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE US_FDA_DATE_REPORTABLE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b252';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IMPLANT_REPORT_TYPE_POPUP 
			SET JAPAN_DATE_REPORTABLE = CAST(JAPAN_DATE_REPORTABLE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE JAPAN_DATE_REPORTABLE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b253';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IMPLANT_REPORT_TYPE_POPUP 
			SET CANADA_DATE_REPORTABLE = CAST(CANADA_DATE_REPORTABLE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CANADA_DATE_REPORTABLE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b254';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IMPLANT_RPT_TYPE_POP_HIST 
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

    currentfilename := 'o210903b255';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IMPLANT_RPT_TYPE_POP_HIST 
			SET US_FDA_DATE_REPORTABLE = CAST(US_FDA_DATE_REPORTABLE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE US_FDA_DATE_REPORTABLE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b256';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IMPLANT_REPORT_TYPE_POPUP 
			SET AUSTRALIA_DATE_REPORTABLE = CAST(AUSTRALIA_DATE_REPORTABLE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE AUSTRALIA_DATE_REPORTABLE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b257';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IMPLANT_RPT_TYPE_POP_HIST 
			SET CANADA_DATE_REPORTABLE = CAST(CANADA_DATE_REPORTABLE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CANADA_DATE_REPORTABLE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b258';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IMPLANT_RPT_TYPE_POP_HIST 
			SET JAPAN_DATE_REPORTABLE = CAST(JAPAN_DATE_REPORTABLE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE JAPAN_DATE_REPORTABLE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b259';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IMPLANT_RPT_TYPE_POP_HIST 
			SET EU_MDV_DATE_REPORTABLE = CAST(EU_MDV_DATE_REPORTABLE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE EU_MDV_DATE_REPORTABLE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b260';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_IMPLANT_RPT_TYPE_POP_HIST 
			SET AUSTRALIA_DATE_REPORTABLE = CAST(AUSTRALIA_DATE_REPORTABLE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE AUSTRALIA_DATE_REPORTABLE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b261';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_MARINE_LOCATION_POPUP 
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

    currentfilename := 'o210903b262';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_MANUFACTURER_SITE 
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

    currentfilename := 'o210903b263';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_PRODUCT 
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

    currentfilename := 'o210903b264';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_PRODUCT_AUDIT 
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

    currentfilename := 'o210903b265';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_PRODUCT_GROUP 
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

    currentfilename := 'o210903b266';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_PRODUCT_MED 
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

    currentfilename := 'o210903b267';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_PRODUCT_MED_AUDIT 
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

    currentfilename := 'o210903b268';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_PRODUCT_STD 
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

    currentfilename := 'o210903b269';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_PRODUCT_STD_AUDIT 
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

    currentfilename := 'o210903b270';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_PRODUCT_SUBGROUP 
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

    currentfilename := 'o210903b271';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_REPORT_TYPE_POPUP 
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

    currentfilename := 'o210903b272';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_REPORT_TYPE_POPUP 
			SET EU_MDV_DATE_REPORTABLE = CAST(EU_MDV_DATE_REPORTABLE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE EU_MDV_DATE_REPORTABLE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b273';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_REPORT_TYPE_POPUP 
			SET CANADA_DATE_REPORTABLE = CAST(CANADA_DATE_REPORTABLE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CANADA_DATE_REPORTABLE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b274';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_REPORT_TYPE_POPUP 
			SET JAPAN_DATE_REPORTABLE = CAST(JAPAN_DATE_REPORTABLE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE JAPAN_DATE_REPORTABLE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b275';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_REPORT_TYPE_POPUP 
			SET AUSTRALIA_DATE_REPORTABLE = CAST(AUSTRALIA_DATE_REPORTABLE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE AUSTRALIA_DATE_REPORTABLE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b276';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_REPORT_TYPE_POPUP_HIST 
			SET US_FDA_DATE_REPORTABLE = CAST(US_FDA_DATE_REPORTABLE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE US_FDA_DATE_REPORTABLE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b277';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_REPORT_TYPE_POPUP_HIST 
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

    currentfilename := 'o210903b278';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_REPORT_TYPE_POPUP_HIST 
			SET EU_MDV_DATE_REPORTABLE = CAST(EU_MDV_DATE_REPORTABLE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE EU_MDV_DATE_REPORTABLE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b279';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_REPORT_TYPE_POPUP_HIST 
			SET CANADA_DATE_REPORTABLE = CAST(CANADA_DATE_REPORTABLE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CANADA_DATE_REPORTABLE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b280';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_REPORT_TYPE_POPUP_HIST 
			SET JAPAN_DATE_REPORTABLE = CAST(JAPAN_DATE_REPORTABLE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE JAPAN_DATE_REPORTABLE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b281';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_REPORT_TYPE_POPUP 
			SET US_FDA_DATE_REPORTABLE = CAST(US_FDA_DATE_REPORTABLE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE US_FDA_DATE_REPORTABLE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b282';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_REPORT_TYPE_POPUP_HIST 
			SET AUSTRALIA_DATE_REPORTABLE = CAST(AUSTRALIA_DATE_REPORTABLE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE AUSTRALIA_DATE_REPORTABLE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b283';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_SOURCE 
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

    currentfilename := 'o210903b284';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_SUBSCRIPTION_RELATION 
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

    currentfilename := 'o210903b285';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_TYPE 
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

    currentfilename := 'o210903b286';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_WARRANTY_POPUP 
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

    currentfilename := 'o210903b287';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CH_WARRANTY_POPUP_HIST 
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

    currentfilename := 'o210903b288';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CONDTNL_FRMT_EMAIL_RCPNT 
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

    currentfilename := 'o210903b289';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CORRECT 
			SET CA_DATE_CREAT = CAST(CA_DATE_CREAT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CA_DATE_CREAT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b290';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CORRECT 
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

    currentfilename := 'o210903b291';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CORRECT 
			SET FLW_DATE_MODIFIED = CAST(FLW_DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE FLW_DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b292';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CORRECT 
			SET PROCESS_DATE_DIS = CAST(PROCESS_DATE_DIS AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_DIS IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b293';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CORRECT 
			SET PROCESS_DATE_CCA = CAST(PROCESS_DATE_CCA AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_CCA IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b294';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CORRECT 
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

    currentfilename := 'o210903b295';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CORRECT 
			SET PROCESS_DATE_FLW = CAST(PROCESS_DATE_FLW AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_FLW IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b296';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CORRECT 
			SET PROCESS_DATE_CLS = CAST(PROCESS_DATE_CLS AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_CLS IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b297';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CORRECT 
			SET DATE_RESPONSE_RECEIVED = CAST(DATE_RESPONSE_RECEIVED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_RESPONSE_RECEIVED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b298';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CORRECT_HIST 
			SET CA_DATE_CREAT = CAST(CA_DATE_CREAT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CA_DATE_CREAT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b299';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CORRECT_HIST 
			SET CA_DATE_REQ = CAST(CA_DATE_REQ AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CA_DATE_REQ IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b300';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CORRECT_HIST 
			SET CA_FLW_DATE = CAST(CA_FLW_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CA_FLW_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b301';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CORRECT_HIST 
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

    currentfilename := 'o210903b302';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CORRECT_HIST 
			SET FLW_DATE_MODIFIED = CAST(FLW_DATE_MODIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE FLW_DATE_MODIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b303';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CORRECT_HIST 
			SET PROCESS_DATE_DIS = CAST(PROCESS_DATE_DIS AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_DIS IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b304';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CORRECT_HIST 
			SET PROCESS_DATE_CCA = CAST(PROCESS_DATE_CCA AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_CCA IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b305';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CORRECT_HIST 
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

    currentfilename := 'o210903b306';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CORRECT_HIST 
			SET PROCESS_DATE_FLW = CAST(PROCESS_DATE_FLW AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_FLW IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b307';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CORRECT_HIST 
			SET PROCESS_DATE_CLS = CAST(PROCESS_DATE_CLS AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_CLS IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b308';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CORRECT_HIST 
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

    currentfilename := 'o210903b309';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CORRECT_HIST 
			SET DATE_RESPONSE_RECEIVED = CAST(DATE_RESPONSE_RECEIVED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_RESPONSE_RECEIVED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b310';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CORRECT_HIST 
			SET DATE_PCA_VERIFIED = CAST(DATE_PCA_VERIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_PCA_VERIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b311';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE CORRECT_HIST 
			SET DATE_EFFECT_VERIFIED = CAST(DATE_EFFECT_VERIFIED AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_EFFECT_VERIFIED IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b312';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DATA_SEGMENT_SUP_OVERRIDE 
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

    currentfilename := 'o210903b313';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_AGING 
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

    currentfilename := 'o210903b314';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_AGING 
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

    currentfilename := 'o210903b315';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_CHILD_DOCS 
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

    currentfilename := 'o210903b316';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_CHILD_DOCS_HIST 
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

    currentfilename := 'o210903b317';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_APPR 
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

    currentfilename := 'o210903b318';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_CATEGORY_EXT 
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

    currentfilename := 'o210903b319';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_CUSTOM_DATA 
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

    currentfilename := 'o210903b320';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_DOCUMENT 
			SET DATE_CHECKEDOUT = CAST(DATE_CHECKEDOUT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_CHECKEDOUT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b321';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_DOCUMENT 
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

    currentfilename := 'o210903b322';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_DOCUMENT 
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

    currentfilename := 'o210903b323';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_DOCUMENT 
			SET DOC_REVIEW_DATE = CAST(DOC_REVIEW_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DOC_REVIEW_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b324';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_DOCUMENT 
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

    currentfilename := 'o210903b325';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_DOCUMENT 
			SET DATE_CREATE = CAST(DATE_CREATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_CREATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b326';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_DOCUMENT 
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

    currentfilename := 'o210903b327';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_DOCUMENT 
			SET DATE_MODIFIED_SECONDARY = CAST(DATE_MODIFIED_SECONDARY AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED_SECONDARY IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b328';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_DOCUMENT 
			SET DATE_CREATE_SECONDARY = CAST(DATE_CREATE_SECONDARY AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_CREATE_SECONDARY IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b329';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_DOCUMENT 
			SET DATE_FILE_MODIFIED_PRIMARY = CAST(DATE_FILE_MODIFIED_PRIMARY AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_FILE_MODIFIED_PRIMARY IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b330';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_DOCUMENT 
			SET DATE_FILE_MODIFIED_SECONDARY = CAST(DATE_FILE_MODIFIED_SECONDARY AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_FILE_MODIFIED_SECONDARY IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b331';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_DOCUMENT 
			SET DATE_CHECKEDIN = CAST(DATE_CHECKEDIN AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_CHECKEDIN IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b332';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_DOCUMENT_HIST 
			SET DATE_CHECKEDOUT = CAST(DATE_CHECKEDOUT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_CHECKEDOUT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b333';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_DOCUMENT_HIST 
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

    currentfilename := 'o210903b334';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_DOCUMENT_HIST 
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

    currentfilename := 'o210903b335';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_DOCUMENT_HIST 
			SET DOC_REVIEW_DATE = CAST(DOC_REVIEW_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DOC_REVIEW_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b336';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_DOCUMENT_HIST 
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

    currentfilename := 'o210903b337';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_DOCUMENT_HIST 
			SET DATE_CREATE = CAST(DATE_CREATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_CREATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b338';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_DOCUMENT_HIST 
			SET DATE_MODIFIED_SECONDARY = CAST(DATE_MODIFIED_SECONDARY AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_MODIFIED_SECONDARY IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b339';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_DOCUMENT_HIST 
			SET DATE_CREATE_SECONDARY = CAST(DATE_CREATE_SECONDARY AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_CREATE_SECONDARY IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b340';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_DOCUMENT_HIST 
			SET DATE_FILE_MODIFIED_PRIMARY = CAST(DATE_FILE_MODIFIED_PRIMARY AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_FILE_MODIFIED_PRIMARY IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b341';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_DOCUMENT_HIST 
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

    currentfilename := 'o210903b342';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_DOCUMENT_HIST 
			SET DATE_FILE_MODIFIED_SECONDARY = CAST(DATE_FILE_MODIFIED_SECONDARY AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_FILE_MODIFIED_SECONDARY IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b343';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_DOCUMENT_HIST 
			SET DATE_CHECKEDIN = CAST(DATE_CHECKEDIN AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_CHECKEDIN IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b344';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_PROCESS_REPORT_EXT 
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

    currentfilename := 'o210903b345';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_RELEASED 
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

    currentfilename := 'o210903b346';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_REPOSITORY 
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

    currentfilename := 'o210903b347';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_SUBSCRIPTION_RELATION 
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

    currentfilename := 'o210903b348';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_TYPE 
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

    currentfilename := 'o210903b349';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE DM_TYPE_HIST 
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

    currentfilename := 'o210903b350';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_AGING 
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

    currentfilename := 'o210903b351';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_AGING 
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

    currentfilename := 'o210903b352';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_APPR 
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

    currentfilename := 'o210903b353';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_APPROVALS 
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

    currentfilename := 'o210903b354';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_CUSTOM_DATA 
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

    currentfilename := 'o210903b355';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_CUSTOM_DATA 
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

    currentfilename := 'o210903b356';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_DETECTION_CONTROL 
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

    currentfilename := 'o210903b357';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_CUSTOM_DATA 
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

    currentfilename := 'o210903b358';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_CUSTOM_DATA 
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

    currentfilename := 'o210903b359';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_FAILURE_MODE 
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

    currentfilename := 'o210903b360';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_PREVENTION_CONTROL 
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

    currentfilename := 'o210903b361';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_RECORD 
			SET FME_DATE_CREAT = CAST(FME_DATE_CREAT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE FME_DATE_CREAT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b362';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_RECORD 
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

    currentfilename := 'o210903b363';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_RECORD 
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

    currentfilename := 'o210903b364';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_RECORD 
			SET FME_EXTENSION = CAST(FME_EXTENSION AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE FME_EXTENSION IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b365';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_RECORD 
			SET PROCESS_DATE_WP = CAST(PROCESS_DATE_WP AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_WP IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b366';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_RECORD 
			SET PROCESS_DATE_CLS = CAST(PROCESS_DATE_CLS AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_CLS IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b367';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_RECORD 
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

    currentfilename := 'o210903b368';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_RECORD 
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

    currentfilename := 'o210903b369';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_RECORD_HIST 
			SET FME_DATE_CREAT = CAST(FME_DATE_CREAT AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE FME_DATE_CREAT IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b370';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_RECORD_HIST 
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

    currentfilename := 'o210903b371';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_RECORD 
			SET PROCESS_DATE_WCL = CAST(PROCESS_DATE_WCL AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_WCL IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b372';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_RECORD_HIST 
			SET PROCESS_DATE_WP = CAST(PROCESS_DATE_WP AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_WP IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b373';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_RECORD_HIST 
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

    currentfilename := 'o210903b374';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_RECORD_HIST 
			SET PROCESS_DATE_WCL = CAST(PROCESS_DATE_WCL AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_WCL IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b375';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_RECORD_HIST 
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

    currentfilename := 'o210903b376';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_RECORD_HIST 
			SET PROCESS_DATE_CLS = CAST(PROCESS_DATE_CLS AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE PROCESS_DATE_CLS IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b377';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_RECORD_HIST 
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

    currentfilename := 'o210903b378';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_TASK_PLAN 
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

    currentfilename := 'o210903b379';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_SUBSCRIPTION_RELATION 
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

    currentfilename := 'o210903b380';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_TASK_PLAN 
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

    currentfilename := 'o210903b381';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_TASK_PLAN 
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

    currentfilename := 'o210903b382';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_TASK_PLAN 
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

    currentfilename := 'o210903b383';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_RECORD_HIST 
			SET FME_EXTENSION = CAST(FME_EXTENSION AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE FME_EXTENSION IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b384';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_TASK_PLAN_HIST 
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

    currentfilename := 'o210903b385';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_TASK_PLAN 
			SET LAST_ESC_DATE = CAST(LAST_ESC_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LAST_ESC_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b386';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_TASK_PLAN_HIST 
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

    currentfilename := 'o210903b387';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_TASK_PLAN_HIST 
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

    currentfilename := 'o210903b388';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_TASK_PLAN 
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

    currentfilename := 'o210903b389';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_TASK_PLAN_HIST 
			SET LAST_ESC_DATE = CAST(LAST_ESC_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LAST_ESC_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b390';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_TASK_PLAN_HIST 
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

    currentfilename := 'o210903b391';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_TASK_PLAN_HIST 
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

    currentfilename := 'o210903b392';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_TYPE_HIST 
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

    currentfilename := 'o210903b393';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_ACTION_CODES 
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

    currentfilename := 'o210903b394';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE FME_TYPE 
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

    currentfilename := 'o210903b395';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_AGENT_LOG_DETAIL 
			SET LOG_DATE = CAST(LOG_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LOG_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b396';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_AGENT_SERVERS_V 
			SET LAST_ACTIVE_TIME = CAST(LAST_ACTIVE_TIME AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LAST_ACTIVE_TIME IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b397';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_AGENT_SERVICE_TO_SERVER 
			SET LAST_ACTIVE_TIME = CAST(LAST_ACTIVE_TIME AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LAST_ACTIVE_TIME IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b398';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_AGENT_STATUS 
			SET NEXT_START_TIME = CAST(NEXT_START_TIME AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NEXT_START_TIME IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b399';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_AGENT_STATUS 
			SET LAST_RUN_TIME = CAST(LAST_RUN_TIME AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LAST_RUN_TIME IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b400';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_AGENT_OPTIONS 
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

    currentfilename := 'o210903b401';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_ALT_ITEM 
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

    currentfilename := 'o210903b402';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_ALT_ITEM 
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

    currentfilename := 'o210903b403';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_APP_CLASS 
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

    currentfilename := 'o210903b404';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_APPR_GROUPS_TO_LOGIN_REL 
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

    currentfilename := 'o210903b405';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_AQL_SAMPLE_EXT 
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

    currentfilename := 'o210903b406';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_ATTACH_HIST 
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

    currentfilename := 'o210903b407';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_APPR_REJECT 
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

    currentfilename := 'o210903b408';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_AUDIT 
			SET LOGIN_TIME = CAST(LOGIN_TIME AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LOGIN_TIME IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b409';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_AUDIT 
			SET LAST_PING_TIME = CAST(LAST_PING_TIME AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LAST_PING_TIME IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b410';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_AUDIT_HOURLY_CNT 
			SET DATE_HOUR = CAST(DATE_HOUR AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE DATE_HOUR IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b411';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_AUTO_LEVEL_EXT 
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

    currentfilename := 'o210903b412';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_BIN_LOCATION_CODES 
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

    currentfilename := 'o210903b413';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_BUSINESS_UNIT 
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

    currentfilename := 'o210903b414';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_CA_CODE 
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

    currentfilename := 'o210903b415';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_CATEGORY 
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

    currentfilename := 'o210903b416';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_CAUSE_CODES 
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

    currentfilename := 'o210903b417';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_AUDIT 
			SET LOGOUT_TIME = CAST(LOGOUT_TIME AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LOGOUT_TIME IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b418';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_CHAR_MANAGEMENT 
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

    currentfilename := 'o210903b419';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_CHAR_MANAGEMENT_DRAWING 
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

    currentfilename := 'o210903b420';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_CHAR_MANAGEMENT_HIST 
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

    currentfilename := 'o210903b421';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_CHAR_MNGMNT_BUBBLES_HIST 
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

    currentfilename := 'o210903b422';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_CHAR_MNGMNT_BUBBLES 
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

    currentfilename := 'o210903b423';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_CLAUSE_CODE 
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

    currentfilename := 'o210903b424';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_COMM_CODE 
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

    currentfilename := 'o210903b425';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_COMM_CODE 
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

    currentfilename := 'o210903b426';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_CONTRACT 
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

    currentfilename := 'o210903b427';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_DASHBOARD_CHART 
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

    currentfilename := 'o210903b428';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_DASHBOARD_CONFIG 
			SET NEXT_START_TIME = CAST(NEXT_START_TIME AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NEXT_START_TIME IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b429';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_DASHBOARD_CONFIG_WEB 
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

    currentfilename := 'o210903b430';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_DASHBOARD_CONFIG_WEB 
			SET LAST_RUN_TIME = CAST(LAST_RUN_TIME AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LAST_RUN_TIME IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b431';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_DASHBOARD_CONFIG_WEB 
			SET NEXT_START_TIME = CAST(NEXT_START_TIME AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE NEXT_START_TIME IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b432';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_DASHBOARD_VALUE 
			SET SNAPSHOT_DATETIME = CAST(SNAPSHOT_DATETIME AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SNAPSHOT_DATETIME IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b433';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_DASHBOARD_VALUE_WEB 
			SET SNAPSHOT_DATETIME = CAST(SNAPSHOT_DATETIME AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SNAPSHOT_DATETIME IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b434';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_DEFECT_CODES 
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

    currentfilename := 'o210903b435';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_COUNTRY_CODE 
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

    currentfilename := 'o210903b436';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_DEFECT_LOCATION 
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

    currentfilename := 'o210903b437';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_DEPARTMENT_TO_APROVALS_EXT 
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

    currentfilename := 'o210903b438';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_DEPARTMENTS 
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

    currentfilename := 'o210903b439';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_DEPARTMENTS 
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

    currentfilename := 'o210903b440';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_DESIGN_AUTHORITY 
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

    currentfilename := 'o210903b441';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_DLL_FORMS 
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

    currentfilename := 'o210903b442';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_DISP_CODES 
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

    currentfilename := 'o210903b443';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_DM_CUSTOMER_REL 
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

    currentfilename := 'o210903b444';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_DM_ITEM_MASTER_REL 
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

    currentfilename := 'o210903b445';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_DM_VENDOR_REL 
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

    currentfilename := 'o210903b446';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_DM_VENDOR_REL_HIST 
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

    currentfilename := 'o210903b447';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_DPM_RESULTS 
			SET CALC_DATE = CAST(CALC_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE CALC_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b448';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_EMAIL_MSG 
			SET ENTERED_DATE = CAST(ENTERED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE ENTERED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b449';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_EMAIL_MSG_WEB 
			SET ENTERED_DATE = CAST(ENTERED_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE ENTERED_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b450';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_EMAIL_MSG_WEB 
			SET SENT_DATE = CAST(SENT_DATE AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE SENT_DATE IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b451';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_CUSTOMER 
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

    currentfilename := 'o210903b452';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_DASHBOARD_CONFIG 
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

    currentfilename := 'o210903b453';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_DASHBOARD_CONFIG 
			SET LAST_RUN_TIME = CAST(LAST_RUN_TIME AS TIMESTAMP WITH TIME ZONE) AT TIME ZONE ''UTC'' 
			WHERE LAST_RUN_TIME IS NOT NULL';
		EXCEPTION
		WHEN table_does_not_exist THEN
		  NULL;
		END;
		update_end_step(currentfilename);
		commit;
	END;
    END IF;

    currentfilename := 'o210903b454';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_FACTORY_CODE 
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

    currentfilename := 'o210903b455';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_FINDING_CODES 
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

    currentfilename := 'o210903b456';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_FRACAS_IDENTIFIER 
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

    currentfilename := 'o210903b457';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_HOST_ERRORS 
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

    currentfilename := 'o210903b458';
	res := update_begin_step(currentfilename, version);
	IF res = 0 then
	BEGIN
		BEGIN 
			Execute Immediate 'UPDATE G_HOST_RECEIVER_STATUS 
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
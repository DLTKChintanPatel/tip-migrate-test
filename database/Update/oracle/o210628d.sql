/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2021
    mods by: Selva
       date: 06/28/2021
   versions: 10.0.0.16
      issue: TWJ-860
       desc: Add new columns RISK_PRIORITY_MED_THRES, RISK_PRIORITY_HIGH_THRES, RISK_PRIORITY_EXTR_THRES,RISK_PRIORITY_LOW_COLOR ,RISK_PRIORITY_MED_COLOR ,
             RISK_PRIORITY_HIGH_COLOR,RISK_PRIORITY_EXTR_COLOR ,RISK_PRIORITY_LOW_CA_REQ,RISK_PRIORITY_MED_CA_REQ,RISK_PRIORITY_HIGH_CA_REQ,RISK_PRIORITY_EXTR_CA_REQ
             LIMIT_TASK_PLAN_COMPLETEM,SPECIFIED_RPN,REQ_ALL_LINKED_CA_CLS,ALW_TASK_PLAN_COMPLETE_WO_CA,REQ_CLS_CA_FOR_TASK_PLAN_COMP,TRANSFER_TEXT_FOR_CA,USE_RSK_TYPE_TO_CA_TYPE_REL
             TO RSK_TYPE_HIST TABLE
*/

set serveroutput on;
DECLARE
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
  column_exists EXCEPTION;
  PRAGMA EXCEPTION_INIT(column_exists, -1430);
BEGIN
  filename := 'o210628d';
  res := update_begin_step(filename, '10.0.0.15');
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
			Execute Immediate 'ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_MED_THRES NUMBER(10, 0)  NULL';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;

		  BEGIN
			Execute Immediate 'ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_HIGH_THRES NUMBER(10, 0) NULL';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;

		  BEGIN
			Execute Immediate 'ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_EXTR_THRES NUMBER(10, 0) NULL ';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;

		  BEGIN
			Execute Immediate 'ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_LOW_COLOR VARCHAR2(7 CHAR) NULL';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;

      BEGIN
			Execute Immediate 'ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_MED_COLOR VARCHAR2(7 CHAR) NULL';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
	  END;

      BEGIN
			Execute Immediate 'ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_HIGH_COLOR VARCHAR2(7 CHAR) NULL';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;

      BEGIN
			Execute Immediate 'ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_EXTR_COLOR VARCHAR2(7 CHAR) NULL';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;

      BEGIN
			Execute Immediate 'ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_LOW_CA_REQ VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;

      BEGIN
			Execute Immediate 'ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_MED_CA_REQ VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;

      BEGIN
			Execute Immediate 'ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_HIGH_CA_REQ VARCHAR2(1 CHAR) DEFAULT ''T'' NOT NULL';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;

      BEGIN
			Execute Immediate 'ALTER TABLE RSK_TYPE_HIST ADD RISK_PRIORITY_EXTR_CA_REQ VARCHAR2(1 CHAR) DEFAULT ''T'' NOT NULL';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;

      BEGIN
			Execute Immediate 'ALTER TABLE RSK_TYPE_HIST ADD LIMIT_TASK_PLAN_COMPLETE VARCHAR2(1 CHAR) DEFAULT ''N'' NOT NULL';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;

      BEGIN
			Execute Immediate 'ALTER TABLE RSK_TYPE_HIST ADD SPECIFIED_RPN NUMBER(10,0) DEFAULT 0 NOT NULL';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;

      BEGIN
			Execute Immediate 'ALTER TABLE RSK_TYPE_HIST ADD REQ_ALL_LINKED_CA_CLS VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;

      BEGIN
			Execute Immediate 'ALTER TABLE RSK_TYPE_HIST ADD ALW_TASK_PLAN_COMPLETE_WO_CA VARCHAR2(1 CHAR) DEFAULT ''N'' NOT NULL';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;


      BEGIN
			Execute Immediate 'ALTER TABLE RSK_TYPE_HIST ADD REQ_CLS_CA_FOR_TASK_PLAN_COMP VARCHAR2(1 CHAR) DEFAULT ''N'' NOT NULL';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;

      BEGIN
			Execute Immediate 'ALTER TABLE RSK_TYPE_HIST ADD TRANSFER_TEXT_FOR_CA VARCHAR2(1 CHAR) DEFAULT ''T'' NOT NULL';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
		  END;

      BEGIN
			Execute Immediate 'ALTER TABLE RSK_TYPE_HIST ADD USE_RSK_TYPE_TO_CA_TYPE_REL VARCHAR2(1 CHAR) DEFAULT ''F'' NOT NULL';
		  EXCEPTION
		    WHEN column_exists THEN
			  NULL;
	   END;

	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ESC_NOTIFY_WCA'
		  and upper(table_name) = 'RSK_TYPE_HIST';
	  if (v_column_exists > 0) then
		  Execute Immediate 'ALTER TABLE RSK_TYPE_HIST RENAME COLUMN ESC_NOTIFY_WCA TO ESC_NOTIFY_WP';
	  end if;

	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ESC_OVERDUE_WCA'
		  and upper(table_name) = 'RSK_TYPE_HIST';
	  if (v_column_exists > 0) then
		  Execute Immediate 'ALTER TABLE RSK_TYPE_HIST RENAME COLUMN ESC_OVERDUE_WCA TO ESC_OVERDUE_WP';
	  end if;

	  Select count(*) into v_column_exists
		from user_tab_cols
		where upper(column_name) = 'ALW_VD_FROM_WCA'
		  and upper(table_name) = 'RSK_TYPE_HIST';
	  if (v_column_exists > 0) then
		  Execute Immediate 'ALTER TABLE RSK_TYPE_HIST RENAME COLUMN ALW_VD_FROM_WCA TO ALW_VD_FROM_WP';
	  end if;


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

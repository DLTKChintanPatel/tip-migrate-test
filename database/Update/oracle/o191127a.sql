/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: Enosis
       date: 11/27/2019
   versions: 10.0.0.08
      issue: TQ-1532
       desc: Add Revised by and Date Revised columns for CH_COST_WORK_TYPE, NC_TASK_CODE, G_CLAUSE_CODE,
       G_DEPARTMENTS, TM_JOB_CODE, AC_EXPORT_CLASSIFICATION, G_BIN_LOCATION_CODES, G_DEFECT_CODES,
       G_PART_GROUP, G_ACTION_CODES, G_CAUSE_CODES, G_COMPLAINT_CODE, G_CA_CODE, TM_WORK_SHIFT,
       AM_PF_CODES, CA_CATEGORY, CA_HUMAN_FACTOR_CATEGORY, G_RISK_ASSESSMENT_LEVEL, G_DISP_CODES,
       G_COMM_CODE, G_LOCATION_CODES, CH_CUSTOMER_TYPE, CH_ENVIRONMENT, CH_EVENT_LOCATION,
       CH_MANUFACTURER_SITE, CH_PRODUCT_SUBGROUP, CH_PRODUCT_GROUP, G_PROGRAM_CODE, G_PROCESS_CODES,
       TM_PERSONNEL_CLASS, TM_PERSONNEL_TYPE, G_SUBSCRIPTION_IDENT, AC_PERSONNEL_TITLE, CH_SOURCEtable
 New Fields: REVISED_BY, DATE_REVISED
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_column_exists number := 0;
BEGIN
  filename := 'o191127a';
  res := update_begin_step(filename, '10.0.0.08');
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
    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'CH_COST_WORK_TYPE';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE CH_COST_WORK_TYPE ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'CH_COST_WORK_TYPE';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE CH_COST_WORK_TYPE ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'NC_TASK_CODE';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE NC_TASK_CODE ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'NC_TASK_CODE';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE NC_TASK_CODE ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'G_CLAUSE_CODE';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_CLAUSE_CODE ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'G_CLAUSE_CODE';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_CLAUSE_CODE ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'G_DEPARTMENTS';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_DEPARTMENTS ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'G_DEPARTMENTS';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_DEPARTMENTS ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'TM_JOB_CODE';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE TM_JOB_CODE ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'TM_JOB_CODE';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE TM_JOB_CODE ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'AC_EXPORT_CLASSIFICATION';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE AC_EXPORT_CLASSIFICATION ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'AC_EXPORT_CLASSIFICATION';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE AC_EXPORT_CLASSIFICATION ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'G_BIN_LOCATION_CODES';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_BIN_LOCATION_CODES ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'G_BIN_LOCATION_CODES';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_BIN_LOCATION_CODES ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'G_DEFECT_CODES';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_DEFECT_CODES ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'G_DEFECT_CODES';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_DEFECT_CODES ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'G_PART_GROUP';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_PART_GROUP ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'G_PART_GROUP';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_PART_GROUP ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'G_ACTION_CODES';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_ACTION_CODES ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'G_ACTION_CODES';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_ACTION_CODES ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'G_CAUSE_CODES';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_CAUSE_CODES ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'G_CAUSE_CODES';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_CAUSE_CODES ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'G_COMPLAINT_CODE';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_COMPLAINT_CODE ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'G_COMPLAINT_CODE';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_COMPLAINT_CODE ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'G_CA_CODE';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_CA_CODE ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'G_CA_CODE';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_CA_CODE ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'TM_WORK_SHIFT';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE TM_WORK_SHIFT ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'TM_WORK_SHIFT';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE TM_WORK_SHIFT ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'AM_PF_CODES';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE AM_PF_CODES ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'AM_PF_CODES';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE AM_PF_CODES ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'CA_CATEGORY';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE CA_CATEGORY ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'CA_CATEGORY';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE CA_CATEGORY ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'CA_HUMAN_FACTOR_CATEGORY';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE CA_HUMAN_FACTOR_CATEGORY ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'CA_HUMAN_FACTOR_CATEGORY';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE CA_HUMAN_FACTOR_CATEGORY ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'G_RISK_ASSESSMENT_LEVEL';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_RISK_ASSESSMENT_LEVEL ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'G_RISK_ASSESSMENT_LEVEL';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_RISK_ASSESSMENT_LEVEL ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'G_DISP_CODES';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_DISP_CODES ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'G_DISP_CODES';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_DISP_CODES ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'G_COMM_CODE';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_COMM_CODE ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'G_COMM_CODE';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_COMM_CODE ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'G_LOCATION_CODES';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_LOCATION_CODES ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'G_LOCATION_CODES';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_LOCATION_CODES ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'CH_CUSTOMER_TYPE';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE CH_CUSTOMER_TYPE ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'CH_CUSTOMER_TYPE';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE CH_CUSTOMER_TYPE ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'CH_ENVIRONMENT';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE CH_ENVIRONMENT ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'CH_ENVIRONMENT';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE CH_ENVIRONMENT ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'CH_EVENT_LOCATION';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE CH_EVENT_LOCATION ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'CH_EVENT_LOCATION';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE CH_EVENT_LOCATION ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'CH_MANUFACTURER_SITE';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE CH_MANUFACTURER_SITE ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'CH_MANUFACTURER_SITE';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE CH_MANUFACTURER_SITE ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'CH_PRODUCT_SUBGROUP';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE CH_PRODUCT_SUBGROUP ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'CH_PRODUCT_SUBGROUP';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE CH_PRODUCT_SUBGROUP ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'CH_PRODUCT_GROUP';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE CH_PRODUCT_GROUP ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'CH_PRODUCT_GROUP';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE CH_PRODUCT_GROUP ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'G_PROGRAM_CODE';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_PROGRAM_CODE ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'G_PROGRAM_CODE';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_PROGRAM_CODE ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'G_PROCESS_CODES';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_PROCESS_CODES ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'G_PROCESS_CODES';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_PROCESS_CODES ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'TM_PERSONNEL_CLASS';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE TM_PERSONNEL_CLASS ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'TM_PERSONNEL_CLASS';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE TM_PERSONNEL_CLASS ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'TM_PERSONNEL_TYPE';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE TM_PERSONNEL_TYPE ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'TM_PERSONNEL_TYPE';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE TM_PERSONNEL_TYPE ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'G_SUBSCRIPTION_IDENT';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_SUBSCRIPTION_IDENT ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'G_SUBSCRIPTION_IDENT';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE G_SUBSCRIPTION_IDENT ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'AC_PERSONNEL_TITLE';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE AC_PERSONNEL_TITLE ADD DATE_REVISED DATE NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'AC_PERSONNEL_TITLE';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE AC_PERSONNEL_TITLE ADD REVISED_BY VARCHAR2(8 CHAR) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'REVISED_BY'
        and upper(table_name) = 'CH_SOURCE';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE CH_SOURCE ADD REVISED_BY VARCHAR2(8 char) NULL';
    end if;

    Select count(*) into v_column_exists
      from user_tab_cols
      where upper(column_name) = 'DATE_REVISED'
        and upper(table_name) = 'CH_SOURCE';
    if (v_column_exists = 0) then
      Execute Immediate 'ALTER TABLE CH_SOURCE ADD DATE_REVISED DATE NULL';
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





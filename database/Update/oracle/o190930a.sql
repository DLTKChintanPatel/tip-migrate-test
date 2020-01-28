/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2019
    mods by: mwi
       date: 9/26/2019
   versions: 10.0.0.06
      issue: 
       desc: Correct numbering of the sequence
 New Fields: 
   
*/

set serveroutput on;
whenever sqlerror exit sql.sqlcode;

DECLARE 
  filename varchar(10);
  res NUMBER;
  v_sql LONG;
  already_exists exception;
  const_already_exists exception;
  constraint_not_exists exception;
  pragma exception_init(already_exists, -955);
  pragma exception_init(const_already_exists, -02260);
  pragma exception_init(constraint_not_exists, -02443);
BEGIN
  filename := 'o190930a';
  res := update_begin_step(filename, '10.0.0.06');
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
		Execute Immediate
		'Update G_OPERATION Set PLAN_NUMBER = 0 Where PLAN_NUMBER IS NULL';

		Execute Immediate
		'Update G_OPERATION Set PLAN_REVISION = 0 Where PLAN_REVISION IS NULL';

		Execute Immediate
		'Update G_OPERATION_HIST Set PLAN_NUMBER = 0 Where PLAN_NUMBER IS NULL';

		Execute Immediate
		'Update G_OPERATION_HIST Set PLAN_REVISION = 0 Where PLAN_REVISION IS NULL';

		Execute Immediate
		'Update G_OPERATION_EXT Set PLAN_NUMBER = 0 Where PLAN_NUMBER IS NULL';

		Execute Immediate
		'Update G_OPERATION_EXT Set PLAN_REVISION = 0 Where PLAN_REVISION IS NULL';

		Execute Immediate
		'Update G_WORK_ORDERS Set PLAN_NUMBER = 0 Where PLAN_NUMBER IS NULL';

		Execute Immediate
		'Update G_WORK_ORDERS Set PLAN_REVISION = 0 Where PLAN_REVISION IS NULL';

		Execute Immediate
		'Update G_ROUTE_CODE Set PLAN_NUMBER = 0 Where PLAN_NUMBER IS NULL';

		Execute Immediate
		'Update G_ROUTE_CODE Set PLAN_REVISION = 0 Where PLAN_REVISION IS NULL';

		Execute Immediate
		'Update G_OPERATION_TO_SN_DEFECT Set PLAN_NUMBER = 0 Where PLAN_NUMBER IS NULL';

		Execute Immediate
		'Update G_OPERATION_TO_SN_DEFECT Set PLAN_REVISION = 0 Where PLAN_REVISION IS NULL';

		Execute Immediate
		'Update G_OPERATION_TO_SKILL Set PLAN_NUMBER = 0 Where PLAN_NUMBER IS NULL';

		Execute Immediate
		'Update G_OPERATION_TO_SKILL Set PLAN_REVISION = 0 Where PLAN_REVISION IS NULL';

		Execute Immediate
		'Update G_ROUTE_OPERATION_STEPS Set PLAN_NUMBER = 0 Where PLAN_NUMBER IS NULL';

		Execute Immediate
		'Update G_ROUTE_OPERATION_STEPS Set PLAN_REVISION = 0 Where PLAN_REVISION IS NULL';

		Execute Immediate
		'Update SN_SPEC_INSTRUCTIONS_EXT Set PLAN_NUMBER = 0 Where PLAN_NUMBER IS NULL';

		Execute Immediate
		'Update SN_SPEC_INSTRUCTIONS_EXT Set PLAN_REVISION = 0 Where PLAN_REVISION IS NULL';

		Execute Immediate
		'Alter Table G_OPERATION Modify PLAN_NUMBER NUMBER(10, 0) DEFAULT 0';

		Execute Immediate
		'Alter Table G_OPERATION Modify PLAN_REVISION NUMBER(10, 0) DEFAULT 0';

		Execute Immediate
		'Alter Table G_OPERATION_HIST Modify PLAN_NUMBER NUMBER(10, 0) DEFAULT 0';  

		Execute Immediate
		'Alter Table G_OPERATION_HIST Modify PLAN_REVISION NUMBER(10, 0) DEFAULT 0';

		Execute Immediate
		'Alter Table G_OPERATION_EXT Modify PLAN_NUMBER NUMBER(10, 0) DEFAULT 0';  

		Execute Immediate
		'Alter Table G_OPERATION_EXT Modify PLAN_REVISION NUMBER(10, 0) DEFAULT 0';

		Execute Immediate
		'alter table G_WORK_ORDERS Modify PLAN_NUMBER NUMBER(10, 0) DEFAULT 0';

		Execute Immediate
		'alter table G_WORK_ORDERS Modify PLAN_REVISION NUMBER(10, 0) DEFAULT 0';

		Execute Immediate
		'alter table G_ROUTE_CODE Modify PLAN_NUMBER NUMBER(10, 0) DEFAULT 0';

		Execute Immediate
		'alter table G_ROUTE_CODE Modify PLAN_REVISION NUMBER(10, 0) DEFAULT 0';

		Execute Immediate
		'alter table G_OPERATION_TO_SN_DEFECT Modify PLAN_NUMBER NUMBER(10, 0) DEFAULT 0';

		Execute Immediate
		'alter table G_OPERATION_TO_SN_DEFECT Modify PLAN_REVISION NUMBER(10, 0) DEFAULT 0';

		Execute Immediate
		'alter table G_OPERATION_TO_SKILL Modify PLAN_NUMBER NUMBER(10, 0) DEFAULT 0';

		Execute Immediate
		'alter table G_OPERATION_TO_SKILL Modify PLAN_REVISION NUMBER(10, 0) DEFAULT 0';

		Execute Immediate
		'alter table G_ROUTE_OPERATION_STEPS Modify PLAN_NUMBER NUMBER(10, 0) DEFAULT 0';

		Execute Immediate
		'alter table G_ROUTE_OPERATION_STEPS Modify PLAN_REVISION NUMBER(10, 0) DEFAULT 0';

		Execute Immediate
		'alter table SN_SPEC_INSTRUCTIONS_EXT Modify PLAN_NUMBER NUMBER(10, 0) DEFAULT 0';

		Execute Immediate
		'alter table SN_SPEC_INSTRUCTIONS_EXT Modify PLAN_REVISION NUMBER(10, 0) DEFAULT 0';
		
		begin
		  v_sql := 'create unique index GOPERATION001 on G_OPERATION(OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION, BUSINESS_UNIT)';
		  execute immediate v_sql;
		exception
		  WHEN already_exists THEN
			NULL; -- suppresses ORA-00955 exception
		end;
		
		begin
		  v_sql := 'create unique index G_OPERATION_HIST001 on G_OPERATION_HIST(OPERATION_CODE, REVISION, PLAN_NUMBER, PLAN_REVISION, BUSINESS_UNIT)';
		  execute immediate v_sql;
		exception
		  WHEN already_exists THEN
			NULL; -- suppresses ORA-00955 exception
		end;
		
		begin
		  v_sql := 'CREATE UNIQUE INDEX G_OPERATION_TO_SKILL001 ON G_OPERATION_TO_SKILL (OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION, SKILL_LEVEL, BUSINESS_UNIT)';
		  execute immediate v_sql;
		exception
		  WHEN already_exists THEN
			NULL; -- suppresses ORA-00955 exception
		end;
		
		begin
		  v_sql := 'CREATE UNIQUE INDEX G_OPERATION_TO_SN_DEFECT001 ON G_OPERATION_TO_SN_DEFECT (OPERATION_CODE, PLAN_NUMBER, PLAN_REVISION, DEFECTCODE, BUSINESS_UNIT)';
		  execute immediate v_sql;
		exception
		  WHEN already_exists THEN
			NULL; -- suppresses ORA-00955 exception
		end;

		begin
			v_sql := 'Alter Table G_OPERATION_EXT Drop Constraint G_OPERATION_EXT_PK';
		  execute immediate v_sql;
		exception
		  WHEN constraint_not_exists THEN
		  NULL;
		end;

		begin
			v_sql := 'Alter Table G_OPERATION_EXT Add Constraint G_OPERATION_EXT_PK Primary Key (OPERATION_CODE, REVISION, PLAN_NUMBER, PLAN_REVISION, BUSINESS_UNIT)';
		  execute immediate v_sql;
		exception
		  WHEN const_already_exists THEN
		  NULL;
		end;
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
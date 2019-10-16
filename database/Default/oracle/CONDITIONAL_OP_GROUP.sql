SET DEFINE OFF;
set serveroutput on;
whenever sqlerror exit sql.sqlcode;
begin
  dbms_output.put_line('CONDITIONAL_OP_GROUP');
end;
/
ALTER TABLE CONDITIONAL_OP_GROUP DISABLE ALL TRIGGERS;

insert into conditional_op_group (name) values ('numeric');
insert into conditional_op_group (name) values ('text');
insert into conditional_op_group (name, query) values ('segType', 'select e.element_type as "VAL" from g_ui_elements e inner join g_ui_records_to_elements x on x.g_ui_elements_pk = e.g_ui_elements_pk inner join g_ui_custom_records r on r.g_ui_custom_records_pk = x.g_ui_custom_records_pk where r.module_name = :moduleType');
insert into conditional_op_group (name, query) values ('segName', 'select e.label as "VAL" from g_ui_elements e inner join g_ui_records_to_elements x on x.g_ui_elements_pk = e.g_ui_elements_pk inner join g_ui_custom_records r on r.g_ui_custom_records_pk = x.g_ui_custom_records_pk where r.module_name = :moduleType');
insert into conditional_op_group (name, query) values ('workCntr', 'select work_center as "VAL" from g_work_center where business_unit in ( :buList ) and r_status = ''A''');
insert into conditional_op_group (name, query) values ('opCode', 'select operation_code as "VAL" from g_operation where business_unit in ( :buList ) and r_status = ''A''');
insert into conditional_op_group (name, query) values ('opStatus', 'select status_code as "VAL" from g_operation_status where business_unit in ( :buList ) and r_status = ''A''');
ALTER TABLE CONDITIONAL_OP_GROUP ENABLE ALL TRIGGERS;
Commit;
Exit;

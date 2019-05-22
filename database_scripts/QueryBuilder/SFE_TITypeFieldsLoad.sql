delete from q_type_fields where q_type = 'SFE_TI';

-- Serial Number
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_TI', 191,  10, 'SFE_TI_GROUP', 'textfind', null, 'SerialNumberFind');
-- Part Number
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_TI', 192,  20, 'SFE_TI_GROUP', 'textfindmru', 'partNumberMRU', 'PartNumberFind');
-- Work Order
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_TI', 193,  30, 'SFE_TI_GROUP', 'textfindmru', 'workOrderMRU', 'WorkOrderFind');
-- Part Revision
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_TI', 194,  40, 'SFE_TI_GROUP', 'text', null, null);
-- Last Operation
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_TI', 195,  50, 'SFE_TI_GROUP', 'textfindmru', 'operationMRU', 'OperationFind');
-- Last Step Order
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_TI', 196,  60, 'SFE_TI_GROUP', 'number', null, null);
-- Last Sub Step Order
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_TI', 197,  70, 'SFE_TI_GROUP', 'number', null, null);
-- Next Operation
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_TI', 198,  80, 'SFE_TI_GROUP', 'textfindmru', 'operationMRU', 'OperationFind');
-- Next Step Order
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_TI', 199,  90, 'SFE_TI_GROUP', 'number', null, null);
-- Next Sub Step Order
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_TI', 200, 100, 'SFE_TI_GROUP', 'number', null, null);
-- Factory Code
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_TI', 201, 110, 'SFE_TI_GROUP', 'textfindmru', 'factoryCodeMRU', 'FactoryCodeFind');
-- Location Code
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_TI', 202, 120, 'SFE_TI_GROUP', 'textfindmru', 'locationCodeMRU', 'LocationCodeFind');
-- Operator
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_TI', 203, 130, 'SFE_TI_GROUP', 'textfindmru', 'operatorMRU', 'OperatorFind');
-- Date of Operation
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_TI', 204, 140, 'SFE_TI_GROUP', 'date', null, null);
-- NC Number
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_TI', 205, 150, 'SFE_TI_GROUP', 'textfindmru', 'ncNumberMRU', 'NcNumberFind');
-- Work Center
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_TI', 206, 160, 'SFE_TI_GROUP', 'textfindmru', 'workCenterMRU', 'WorkCenterFind');
-- Lot Code
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_TI', 207, 170, 'SFE_TI_GROUP', 'text', null, null);
-- Route Code
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_TI', 188, 180, 'SFE_WO_GROUP', 'textfindmru', 'routeCodeMRU', 'RouteCodeFind');
-- Routing Number
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_TI', 189, 190, 'SFE_WO_GROUP', 'number', null, null);
-- Routing Type
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_TI', 190, 200, 'SFE_WO_GROUP', 'SFEroutingType', null, null);
-- Work Order Type
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_TI', 174, 210, 'SFE_WO_GROUP', 'SFEwoType', null, null);
-- Work Supervisor
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_TI', 187, 220, 'SFE_WO_GROUP', 'textfindmru', 'workSupervisorMRU', 'WorkSupervisorFind');
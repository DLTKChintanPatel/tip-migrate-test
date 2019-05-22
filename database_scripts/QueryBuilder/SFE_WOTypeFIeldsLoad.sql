delete from q_type_fields where q_type = 'SFE_WO';

-- Work Order
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_WO', 165,  10, 'SFE_WO_GROUP', 'textfindmru', 'workOrderMRU', 'WorkOrderFind');
-- Part Number
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_WO', 166,  20, 'SFE_WO_GROUP', 'textfindmru', 'partNumberMRU', 'PartNumberFind');
-- Part Revision
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_WO', 167,  30, 'SFE_WO_GROUP', 'text', null, null);
-- Work Order Status
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_WO', 168,  40, 'SFE_WO_GROUP', 'SFEwoStatus', null, null);
-- Date Added to System
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_WO', 169,  50, 'SFE_WO_GROUP', 'date', null, null);
-- Project 
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_WO', 170,  60, 'SFE_WO_GROUP', 'textfind', null, 'ProjectFind');
-- Contract
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_WO', 171,  70, 'SFE_WO_GROUP', 'textfindmru', 'contractMRU', 'ContractFind');
-- Order Quantity
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_WO', 172,  80, 'SFE_WO_GROUP', 'number', null, null);
-- Planner
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_WO', 173,  90, 'SFE_WO_GROUP', 'text', 'plannerMRU', NULL);
-- Work Order Type
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_WO', 174, 100, 'SFE_WO_GROUP', 'SFEwoType', null, null);
-- Acct Class Code
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_WO', 175, 110, 'SFE_WO_GROUP', 'text', null, null);
-- Host Organization
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_WO', 176, 120, 'SFE_WO_GROUP', 'text', null, null);
-- Repair Number
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_WO', 177, 130, 'SFE_WO_GROUP', 'textfindmru', '', '');
-- Serial Number
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_WO', 178, 140, 'SFE_WO_GROUP', 'textfind', null, 'SerialNumberFind');
-- Subjob Number
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_WO', 179, 150, 'SFE_WO_GROUP', 'text', null, null);
-- Customer
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_WO', 180, 160, 'SFE_WO_GROUP', 'textfindmru', 'customerMRU', 'CustomerFind');
-- Work Order Priority
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_WO', 181, 170, 'SFE_WO_GROUP', 'text', null, null);
-- Work Order Offset
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_WO', 182, 180, 'SFE_WO_GROUP', 'text', null, null);
-- Date Completion Scheduled
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_WO', 183, 190, 'SFE_WO_GROUP', 'date', null, null);
-- Product Group
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_WO', 184, 200, 'SFE_WO_GROUP', 'textfindmru', 'productGroupMRU', 'ProductGroupFind');
-- Product Sub Group
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_WO', 185, 210, 'SFE_WO_GROUP', 'textfindmru', 'prodSubGroupMRU', 'ProdSubGroupFind');
-- FRACAS Identifier
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_WO', 186, 220, 'SFE_WO_GROUP', 'fracasid', null, null);
-- Work Supervisor
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_WO', 187, 230, 'SFE_WO_GROUP', 'textfindmru', 'workSupervisorMRU', 'WorkSupervisorFind');
-- Route Code
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_WO', 188, 240, 'SFE_WO_GROUP', 'textfindmru', 'routeCodeMRU', 'RouteCodeFind');
-- Routing Number
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_WO', 189, 250, 'SFE_WO_GROUP', 'number', null, null);
-- Routing Type
insert into q_type_fields (q_type, q_field_id, q_order, grouping_key, q_op_group_name, mru_name, modal_name) values('SFE_WO', 190, 260, 'SFE_WO_GROUP', 'SFEroutingType', null, null);

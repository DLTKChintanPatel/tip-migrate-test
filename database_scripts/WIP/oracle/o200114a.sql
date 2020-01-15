/*
   Quality Database Modification SQL Script
   Copyright (C) TIP Technologies, Inc. 1989-2020
    mods by: Munish
       date: 01/14/2020
    versions: 10.0.0.09
      issue: 38817
       desc: Add MRP_ROUTE_REV to the G_MANUFACTURING_PLAN table and making Routing to be host version specific.
*/


alter table G_MANUFACTURING_PLAN add MRP_ROUTE_REV varchar2(6 char);

alter table G_MANUFACTURING_PLAN_AUDIT add MRP_ROUTE_REV varchar2(6 char);

alter table STG_WORK_ORDER add MRP_ROUTE_REV varchar2(6 char);
alter table STG_WORK_ORDER add ALTERNATE varchar2(10 char);

insert into Q_FIELD values(885, 'MRP_REVISION', 'MANUFACTURING_PLAN_INFO_FIELDS', 'text', 'G_MANUFACTURING_PLAN.MRP_ROUTE_REV', 'T');

insert into Q_TYPE_FIELDS (Q_TYPE, Q_FIELD_ID, Q_ORDER, GROUPING_KEY, Q_OP_GROUP_NAME) values('MANUFAC_PLAN', 885, 10, 'MANUFACTURING_PLAN_INFO_FIELDS', 'text');

insert into Q_TYPE_QUICKFIELD (Q_TYPE, Q_FIELD_ID, Q_ORDER) values('MANUFAC_PLAN', 885, 10);

drop index G_ROUTE_CODE.G_ROUTE_CODE001;
CREATE UNIQUE INDEX G_ROUTE_CODE001 ON G_ROUTE_CODE (ROUTE_CODE, ROUTING_SEQUENCE_ID, ROUTE_REV, ROUTE_NUMBER, BUSINESS_UNIT, PLAN_NUMBER, PLAN_REVISION, MRP_ROUTE_REV);
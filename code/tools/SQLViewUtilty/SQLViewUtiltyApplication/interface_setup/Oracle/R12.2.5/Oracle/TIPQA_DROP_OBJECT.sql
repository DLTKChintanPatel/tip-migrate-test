/*
  TIPQA ORACLE R12.2.5 Script
  Cleanup of View, Table, Index, function, and Pacakge during upgrade
  Copyright (C) TIP Technologies, Inc. 1989-2020

  Generated via SqlViewUtility on 4/28/2020
  Version 7.10.13.153

  Description:
  mob 1/31/2018 #35433: Added drop objects (views, tables, and packages) for 7.10.1 upgrade.
  rjw 1/4/2018: Add GET_DOC_MEDIA, include the DROP_OBJECT here, per Matt whining about it enough (jk)
  mob 12/8/2017 #33478: Added script to cleanup of View, Table, or Index from 7.9 to 7.10 upgrade.

*/


spool TIPQA_DROP_OBJECT.log
set echo on;

--connect apps/apps

create or replace procedure TIPQA_DROP_OBJECT (objectType varchar2, objectName varchar2)
as
begin 
  declare
    table_view_does_not_exist exception;
    index_does_not_exist exception;
    object_does_not_exist exception;
    PRAGMA EXCEPTION_INIT (table_view_does_not_exist, -942);
    PRAGMA EXCEPTION_INIT (index_does_not_exist, -01418);
    PRAGMA EXCEPTION_INIT (object_does_not_exist, -04043);
  begin
    execute immediate 'drop ' || objectType || ' ' || objectName;
    exception 
      when table_view_does_not_exist then 
        DBMS_OUTPUT.PUT_LINE('Ignoring: table or view ' || objectName || ' does not exist');
      when index_does_not_exist then 
        DBMS_OUTPUT.PUT_LINE('Ignoring: index ' || objectName || ' does not exist');
      when object_does_not_exist then 
        DBMS_OUTPUT.PUT_LINE('Ignoring: object ' || objectName || ' does not exist');
  end;
end;
/
COMMIT;

-------
/* Views */
execute TIPQA_DROP_OBJECT('view', '<TIPQAWEBVIEW>.TIPQA_RECEIVER_TRANSFER_V');
execute TIPQA_DROP_OBJECT('view', '<TIPQAWEBVIEW>.TIPQA_ITEM_CLAUSE_V');
execute TIPQA_DROP_OBJECT('view', '<TIPQAWEBVIEW>.TIPQA_PO_HEADER_CLAUSE_V');
execute TIPQA_DROP_OBJECT('view', '<TIPQAWEBVIEW>.TIPQA_PO_LINE_CLAUSE_V');
execute TIPQA_DROP_OBJECT('view', '<TIPQAWEBVIEW>.TIPQA_PO_LINE_ITEM_MEMO_TEXT_V');
execute TIPQA_DROP_OBJECT('view', '<TIPQAWEBVIEW>.TIPQA_RECEIVER_DISTRIBUTIONS_V');

execute TIPQA_DROP_OBJECT('view', '<TIPQAWEBVIEW>.TIPQA_ROUTINGS_V');
execute TIPQA_DROP_OBJECT('view', '<TIPQAWEBVIEW>.TIPQA_ROUTE_OPERATIONS_V');
execute TIPQA_DROP_OBJECT('view', '<TIPQAWEBVIEW>.TIPQA_WO_ROUTINGS_V');
execute TIPQA_DROP_OBJECT('view', '<TIPQAWEBVIEW>.TIPQA_WO_OPERATIONS_V');
execute TIPQA_DROP_OBJECT('view', '<TIPQAWEBVIEW>.TIPQA_WOROUTE_OPS_DELETE_V');
execute TIPQA_DROP_OBJECT('view', '<TIPQAWEBVIEW>.TIPQA_MBOM_UPPER_V');
execute TIPQA_DROP_OBJECT('view', '<TIPQAWEBVIEW>.TIPQA_MBOM_LOWER_V');
execute TIPQA_DROP_OBJECT('view', '<TIPQAWEBVIEW>.TIPQA_MBOM_DELETE_UPPER_V');
execute TIPQA_DROP_OBJECT('view', '<TIPQAWEBVIEW>.TIPQA_MBOM_DELETE_LOWER_V');
execute TIPQA_DROP_OBJECT('view', '<TIPQAWEBVIEW>.TIPQA_WOBOM_UPPER_V');
execute TIPQA_DROP_OBJECT('view', '<TIPQAWEBVIEW>.TIPQA_WOBOM_LOWER_V');
execute TIPQA_DROP_OBJECT('view', '<TIPQAWEBVIEW>.TIPQA_WBOM_LOWER_DELETE_V');
execute TIPQA_DROP_OBJECT('view', '<TIPQAWEBVIEW>.TIPQA_REF_DESIGNATOR_DELETE_V');
execute TIPQA_DROP_OBJECT('view', '<TIPQAWEBVIEW>.TIPQA_BOM_ITEM_CURRENT_REV_V');
execute TIPQA_DROP_OBJECT('view', '<TIPQAWEBVIEW>.TIPQA_SERIALNUMBER_ASSIGN_DJ_V');
execute TIPQA_DROP_OBJECT('view', '<TIPQAWEBVIEW>.TIPQA_SERIALNUMBER_ASSIGN_OP_V');
execute TIPQA_DROP_OBJECT('view', '<TIPQAWEBVIEW>.TIPQA_SKIPLOT_CERT_V');

/* Functions */
execute TIPQA_DROP_OBJECT('function', '<TIPQAWEBVIEW>.GET_DOC_MEDIA');

/* Indexes */
/* schema = BOM; index owner = SYSTEM */
execute TIPQA_DROP_OBJECT('index', 'SYSTEM.TIPQA_BOM_DELETE_ENTITIES_01');

/* schema = BOM; index owner = SYSTEM */
execute TIPQA_DROP_OBJECT('index', 'SYSTEM.TIPQA_BOM_DEL_SUB_ENTITIES_01');

/* schema = BOM; index owner = SYSTEM */
execute TIPQA_DROP_OBJECT('index', 'SYSTEM.TIPQA_BOM_OPERATIONAL_ROUT_01');

/* schema = BOM; index owner = SYSTEM */
execute TIPQA_DROP_OBJECT('index', 'SYSTEM.TIPQA_BOM_OPERATION_SEQUEN_01');

/* schema = BOM; index owner = APPS */
execute TIPQA_DROP_OBJECT('index', 'TIPQA_BOM_COMPONENTS_B_01');

/* schema = PA; index owner = SYSTEM */
execute TIPQA_DROP_OBJECT('index', 'SYSTEM.TIPQA_PA_PROJECTS_ALL_01');

/* schema = AR; index owner = SYSTEM */
execute TIPQA_DROP_OBJECT('index', 'SYSTEM.TIPQA_HZ_CONTACT_POINTS_01');

/* schema = AR; index owner = SYSTEM */
execute TIPQA_DROP_OBJECT('index', 'SYSTEM.TIPQA_HZ_LOCATIONS_01');

/* schema = INV; index owner = SYSTEM */
execute TIPQA_DROP_OBJECT('index', 'SYSTEM.TIPQA_MTL_CATEGORY_SETS_TL_01');

/* schema = INV; index owner = SYSTEM */
execute TIPQA_DROP_OBJECT('index', 'SYSTEM.TIPQA_MTL_ITEM_CATEGORIES_01');

/* schema = INV; index owner = SYSTEM */
execute TIPQA_DROP_OBJECT('index', 'SYSTEM.TIPQA_MTL_UNIT_TRANSACTIONS_01');

/* schema = HR; index owner = SYSTEM */
execute TIPQA_DROP_OBJECT('index', 'SYSTEM.TIPQA_HR_LOCATIONS_ALL_01');

/* schema = CDS; index owner = SYSTEM */
execute TIPQA_DROP_OBJECT('index', 'SYSTEM.TIPQA_CSD_REPAIRS_01');

/* schema = AP; index owner = SYSTEM */
execute TIPQA_DROP_OBJECT('index', 'SYSTEM.TIPQA_AP_SUPPLIER_CONTACTS_01');

/* schema = AP; index owner = SYSTEM */
execute TIPQA_DROP_OBJECT('index', 'SYSTEM.TIPQA_AP_SUPPLIER_SITES_ALL_01');

/* schema = WIP; index owner = APPS */
execute TIPQA_DROP_OBJECT('index', 'TIPQA_WIP_REQUIREMENT_OPER_01');

/* schema = WIP; index owner = APPS */
execute TIPQA_DROP_OBJECT('index', 'TIPQA_WIP_REQUIREMENT_OPER_02');

/* schema = WIP; index owner = APPS */
execute TIPQA_DROP_OBJECT('index', 'TIPQA_WIP_DISCRETE_JOBS_01');

/* schema = WIP; index owner = APPS */
execute TIPQA_DROP_OBJECT('index', 'TIPQA_WIP_DISCRETE_JOBS_02');

/* schema = WIP; index owner = APPS */
execute TIPQA_DROP_OBJECT('index', 'TIPQA_WIP_DISCRETE_JOBS_03');

/* schema = WIP; index owner = APPS */
execute TIPQA_DROP_OBJECT('index', 'TIPQA_MTL_ITEM_REVISIONS_B_01');

/* schema = WIP; index owner = SYSTEM */
execute TIPQA_DROP_OBJECT('index', 'SYSTEM.TIPQA_MTL_SYSTEM_ITEMS_B_01');

/* schema = WIP; index owner = SYSTEM */
execute TIPQA_DROP_OBJECT('index', 'SYSTEM.TIPQA_WIP_ENTITIES_01');

/* schema = WIP; index owner = SYSTEM */
execute TIPQA_DROP_OBJECT('index', 'SYSTEM.TIPQA_RCV_TRANSACTIONS_01');

/* schema = ; index owner = SYSTEM */
execute TIPQA_DROP_OBJECT('index', 'SYSTEM.TIPQA_FND_ATTACHED_DOCS_01');


/* Tables */
execute TIPQA_DROP_OBJECT('table', '<TIPQAWEBVIEW>.TIPQA_CLAUSE_AUDIT');

execute TIPQA_DROP_OBJECT('table', '<TIPQAWEBVIEW>.TIPQA_BOM_UPPER_DELETE');
execute TIPQA_DROP_OBJECT('table', '<TIPQAWEBVIEW>.TIPQA_BOM_LOWER_DELETE');
execute TIPQA_DROP_OBJECT('table', '<TIPQAWEBVIEW>.TIPQA_WOROUTE_OPS_DELETE');
execute TIPQA_DROP_OBJECT('table', '<TIPQAWEBVIEW>.TIPQA_BOM_DESIG_DELETES_T');
execute TIPQA_DROP_OBJECT('table', '<TIPQAWEBVIEW>.TIPQA_WIP_REQUIREMENTS_T');
execute TIPQA_DROP_OBJECT('table', '<TIPQAWEBVIEW>.TIPQA_WIP_OPERATIONS_T');

/* Packages */
execute TIPQA_DROP_OBJECT('package', '<TIPQAWEBVIEW>.TIPQA_MBOM_DELETE_AUDIT');
execute TIPQA_DROP_OBJECT('package', '<TIPQAWEBVIEW>.TIPQA_WOBOM_COMPONENT_INSERT');
execute TIPQA_DROP_OBJECT('package', '<TIPQAWEBVIEW>.TIPQA_WOROUTE_OPS_INSERT');

-------

-------
drop procedure TIPQA_DROP_OBJECT;
-------


set echo off;
Spool off;

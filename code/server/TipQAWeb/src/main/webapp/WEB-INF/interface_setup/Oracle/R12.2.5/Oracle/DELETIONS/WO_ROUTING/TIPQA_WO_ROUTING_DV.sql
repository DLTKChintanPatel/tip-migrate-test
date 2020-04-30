/*
  TIPQA ORACLE R12.2.5 Interface views for ORACLE database
  Copyright (C) TIP Technologies, Inc. 1989-2020

  Generated via SqlViewUtility on 4/28/2020
  Version 7.10.13.153

  Note: This script will create a spool (log file) and run all necessary SQL Scripts
*/

prompt
prompt *****************************************************************************
prompt *                                                                           *
prompt * A value for the prompted values must be provided for the scripts to work! *
prompt *                                                                           *
prompt *****************************************************************************
prompt

accept spool_file  prompt 'Enter the Name and Directory Path of spool file to use: '
spool &spool_file
set echo on
set verify off

-- Default WO Routing Deletion view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_WO_ROUTING_DV
AS 
SELECT
      WOA.AUDIT_TIMESTAMP           LAST_UPDATE_DATE
    , WOA.AUDIT_TRANSACTION_TYPE    TRANS_TYPE
    , E.ORGANIZATION_ID             ORGANIZATION_ID
    , WOA.WIP_ENTITY_ID             WIP_ENTITY_ID
    , UPPER(IM.SEGMENT1)            ROUTE_CODE     
    , E.WIP_ENTITY_NAME             WORK_ORDER
    , WOA.OPERATION_SEQ_NUM         STEP_ORDER
    , WOA.DESCRIPTION               STEP_ORDER_DESC
    , DECODE(BSO.OPERATION_CODE,NULL,'N/A',BSO.OPERATION_CODE) OPERATION_CODE  
    , NULL                          OPERATION_SEQUENCE_ID
    , WOA.STANDARD_OPERATION_ID     STANDARD_OPERATION_ID
    , NULL                          DEPT_CODE
    , NULL                          ALTERNATE_ROUTING_DESIGNATOR
FROM
      APPS.WIP_OPERATIONS_A         WOA
    , APPS.WIP_ENTITIES             E
    , APPS.BOM_STANDARD_OPERATIONS  BSO
    , APPS.MTL_SYSTEM_ITEMS_B       IM    
WHERE 1 = 1 
  AND WOA.WIP_ENTITY_ID           = E.WIP_ENTITY_ID
  AND WOA.ORGANIZATION_ID         = E.ORGANIZATION_ID
  AND WOA.ORGANIZATION_ID         = IM.ORGANIZATION_ID
  AND E.PRIMARY_ITEM_ID           = IM.INVENTORY_ITEM_ID
  AND WOA.STANDARD_OPERATION_ID   = BSO.STANDARD_OPERATION_ID(+)
  AND WOA.ORGANIZATION_ID         = BSO.ORGANIZATION_ID(+);


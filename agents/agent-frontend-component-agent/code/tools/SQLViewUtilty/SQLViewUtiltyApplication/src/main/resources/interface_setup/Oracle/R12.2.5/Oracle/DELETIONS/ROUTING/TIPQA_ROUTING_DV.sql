/*
  TIPQA ORACLE R12.2.5 Script
  Version 16.02
  Copyright (C) TIP Technologies, Inc. 1989-2022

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

CREATE OR REPLACE FORCE EDITIONABLE VIEW "<TIPQAWEBVIEW>"."TIPQA_ROUTING_DV" ("TIPQA_VIEW_VERSION", "LAST_UPDATE_DATE", "TRANS_TYPE", "TYPE_RECORD", "ORGANIZATION_ID", "ROUTE_CODE", "ROUTE_DESCRIPTION", "ROUTE_REVISION", "STEP_ORDER", "OPERATION_CODE", "STEP_ORDER_DESCRIPTION", "DEPT_CODE", "ROUTING_SEQUENCE_ID", "ASSEMBLY_ITEM_ID", "ROUTING_DESIGNATOR") AS 
  SELECT 
    [TIPQA_VIEW_ORA_VERSION]  			TIPQA_VIEW_VERSION
  , (CASE 
      WHEN BDE.LAST_UPDATE_DATE >= BSE.LAST_UPDATE_DATE OR BSE.LAST_UPDATE_DATE IS NULL THEN
        BDE.LAST_UPDATE_DATE
      ELSE 
        BSE.LAST_UPDATE_DATE
    END) AS                             LAST_UPDATE_DATE
  , 'D'                                 TRANS_TYPE
  , CASE
    WHEN BSE.DELETE_ENTITY_SEQUENCE_ID IS NULL
    THEN 'ROUTE'
    ELSE 'OPER'
    END AS                              TYPE_RECORD  
  , BDE.ORGANIZATION_ID                 ORGANIZATION_ID
  , IM.SEGMENT1                         ROUTE_CODE
  , IM.DESCRIPTION                      ROUTE_DESCRIPTION
  , AMREV.PROCESS_REVISION              ROUTE_REVISION
  , BSE.OPERATION_SEQ_NUM               STEP_ORDER
  , DECODE(SOP.OPERATION_CODE,NULL,'N/A',SOP.OPERATION_CODE) OPERATION_CODE
  , BSE.DESCRIPTION                     STEP_ORDER_DESCRIPTION 
  , NULL                                DEPT_CODE
  , BDE.ROUTING_SEQUENCE_ID             ROUTING_SEQUENCE_ID
  , BDE.INVENTORY_ITEM_ID               ASSEMBLY_ITEM_ID
  , BDE.ALTERNATE_DESIGNATOR            ROUTING_DESIGNATOR
FROM
   APPS.BOM_DELETE_ENTITIES        	    BDE
 , APPS.BOM_DELETE_SUB_ENTITIES    	    BSE
 , APPS.MTL_SYSTEM_ITEMS_B              IM
 , APPS.MTL_RTG_ITEM_REVISIONS          AMREV
 , APPS.BOM_OPERATION_SEQUENCES         OP
 , APPS.BOM_STANDARD_OPERATIONS         SOP
WHERE 1 = 1
  AND BDE.ROUTING_SEQUENCE_ID           = OP.ROUTING_SEQUENCE_ID(+)
  AND OP.STANDARD_OPERATION_ID          = SOP.STANDARD_OPERATION_ID(+)
  AND BDE.DELETE_ENTITY_SEQUENCE_ID     = BSE.DELETE_ENTITY_SEQUENCE_ID(+)
  AND BDE.ORGANIZATION_ID               = IM.ORGANIZATION_ID
  AND BDE.INVENTORY_ITEM_ID             = IM.INVENTORY_ITEM_ID
  AND (BDE.DELETE_DATE                  IS NOT NULL OR BSE.DELETE_DATE IS NOT NULL)
  AND AMREV.ORGANIZATION_ID             = IM.ORGANIZATION_ID
  AND AMREV.INVENTORY_ITEM_ID           = IM.INVENTORY_ITEM_ID
  AND AMREV.EFFECTIVITY_DATE            <= SYSDATE
  AND AMREV.PROCESS_REVISION =
    (SELECT MAX(PROCESS_REVISION)
     FROM APPS.MTL_RTG_ITEM_REVISIONS
     WHERE INVENTORY_ITEM_ID = IM.INVENTORY_ITEM_ID
     AND ORGANIZATION_ID     = IM.ORGANIZATION_ID
    );
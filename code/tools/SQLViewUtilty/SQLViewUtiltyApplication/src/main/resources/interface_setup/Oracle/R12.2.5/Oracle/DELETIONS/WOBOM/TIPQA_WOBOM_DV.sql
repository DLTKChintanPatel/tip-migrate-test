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

-- Default Work Order BOM Deletion view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_WOBOM_DV
AS 
SELECT
      WRLA.AUDIT_TIMESTAMP              LAST_UPDATE_DATE
    , WRLA.AUDIT_TRANSACTION_TYPE       TRANS_TYPE
    , 'COMP'                            TYPE_RECORD
    , D.ORGANIZATION_ID                 ORGANIZATION_ID
    , E.WIP_ENTITY_ID                   BOM_CONFIG_ID
    , E.WIP_ENTITY_NAME                 WORK_ORDER
    , UPPER(IMA.SEGMENT1)               UL_PART_NUMBER
    , IMA.DESCRIPTION                   UL_PART_DESC
    , D.BOM_REVISION                    UL_PART_REV
    , NVL(B.ITEM_NUM,
       WRLA.OPERATION_SEQ_NUM)          LL_COMPONENT_FIND_NUMBER
    , NULL                              STEP_ORDER
    , UPPER(WRLA.SEGMENT1)              LL_PART_NUMBER
    , NULL                              LL_PART_REV    
    , WRLA.QUANTITY_PER_ASSEMBLY        LL_QUANTITY
    , D.START_QUANTITY                  ORDER_QTY
    , NVL(WRLA.COMPONENT_SEQUENCE_ID, 
       WRLA.INVENTORY_ITEM_ID)          COMPONENT_CONFIG_ID
    , B.EFFECTIVITY_DATE                LL_EFFECT_START_DATE
    , B.IMPLEMENTATION_DATE             LL_COMPONENT_RELEASE_DATE
    , B.DISABLE_DATE                    LL_EFFECT_END_DATE
    , NULL                              LL_COMMENTS
    , NULL                              LL_REF_DESIGNATOR
    , CASE
        WHEN B.BASIS_TYPE = 2 THEN 'L'
        ELSE 'I'
      END AS QTY_TYPE
    , (SELECT FLV.MEANING
       FROM APPS.FND_LOOKUP_VALUES FLV
       WHERE FLV.LOOKUP_TYPE = 'WIP_SUPPLY'
         AND FLV.LOOKUP_CODE = B.WIP_SUPPLY_TYPE) LL_SUPPLY_TYPE
FROM
      APPS.WIP_DISCRETE_JOBS            D
    , APPS.WIP_ENTITIES                 E
    , APPS.MTL_SYSTEM_ITEMS_B           IMA
    , APPS.WIP_REQUIREMENT_OPERATIO_A   WRLA
    , APPS.BOM_COMPONENTS_B             B
WHERE 1 = 1 
  AND D.WIP_ENTITY_ID                 = E.WIP_ENTITY_ID
  AND D.ORGANIZATION_ID               = E.ORGANIZATION_ID
  AND D.ORGANIZATION_ID               = IMA.ORGANIZATION_ID
  AND D.PRIMARY_ITEM_ID               = IMA.INVENTORY_ITEM_ID
  AND WRLA.WIP_ENTITY_ID              = E.WIP_ENTITY_ID
  AND WRLA.COMPONENT_SEQUENCE_ID      = B.COMPONENT_SEQUENCE_ID(+)
  AND WRLA.INVENTORY_ITEM_ID          = B.COMPONENT_ITEM_ID(+)
  AND WRLA.AUDIT_TRANSACTION_TYPE     = 'D';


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

-- Default Manufacturing BOM Reference Designator Deletion view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_MBOM_RDES_DV
/* 
VIEW RETURNS ONLY BOM COMPONENT REFERENCE DESIGNATOR DELETIONS. 
REQUIRES ORACLE AUDIT TABLE BOM_REFERENCE_DESIGNATOR_A
*/
AS 
SELECT 
      DDES.AUDIT_TIMESTAMP                LAST_UPDATE_DATE
    , DDES.AUDIT_TRANSACTION_TYPE         TRANS_TYPE
    , 'RDES'                              TYPE_RECORD
    , BOM.BILL_SEQUENCE_ID                BOM_CONFIG_ID
    , 'N/A'                               WORK_ORDER
    , BOM.ORGANIZATION_ID                 ORGANIZATION_ID
    , BOM.ASSEMBLY_ITEM_ID                ASSEMBLY_ITEM_ID
    , BOM.ALTERNATE_BOM_DESIGNATOR        ALTERNATE  
    , UPPER(IMA.SEGMENT1)                 UL_PART_NUMBER
    , IMA.DESCRIPTION                     UL_PART_DESC
    , NULL                                UL_PART_REV
    , BC.COMPONENT_SEQUENCE_ID            COMPONENT_CONFIG_ID
    , BC.COMPONENT_ITEM_ID                COMPONENT_ITEM_ID
    , UPPER(IMC.SEGMENT1)                 LL_PART_NUMBER
    , IMC.DESCRIPTION                     LL_PART_DESC
    , NULL                                LL_PART_REV
    , BC.ITEM_NUM                         LL_COMPONENT_FIND_NUMBER
    , NULL                                STEP_ORDER
    , BC.COMPONENT_QUANTITY               LL_QUANTITY
    , BC.COMPONENT_REMARKS                LL_COMMENTS
    , BC.IMPLEMENTATION_DATE              LL_COMPONENT_RELEASE_DATE
    , BC.EFFECTIVITY_DATE                 LL_EFFECT_START_DATE  
    , BC.DISABLE_DATE                     LL_EFFECT_END_DATE
    , DDES.COMPONENT_REFERENCE_DESIGNATOR LL_REF_DESIGNATOR
    , CASE
        WHEN BC.BASIS_TYPE = 2 THEN 'L'
        ELSE 'I'
      END AS QTY_TYPE
    , (SELECT FLV.MEANING
       FROM APPS.FND_LOOKUP_VALUES FLV
       WHERE FLV.LOOKUP_TYPE = 'WIP_SUPPLY'
         AND FLV.LOOKUP_CODE = BC.WIP_SUPPLY_TYPE) LL_SUPPLY_TYPE
FROM  APPS.BOM_STRUCTURES_B               BOM
    , APPS.BOM_COMPONENTS_B               BC
    , APPS.MTL_SYSTEM_ITEMS_B             IMA
    , APPS.MTL_SYSTEM_ITEMS_B             IMC  
    , APPS.BOM_REFERENCE_DESIGNATOR_A     DDES     /* ENABLE ORACLE AUDIT TABLE */
WHERE 1 = 1
  AND BOM.ASSEMBLY_ITEM_ID              = IMA.INVENTORY_ITEM_ID  
  AND BOM.ORGANIZATION_ID               = IMA.ORGANIZATION_ID  
  AND BC.COMPONENT_ITEM_ID              = IMC.INVENTORY_ITEM_ID
  AND IMA.ORGANIZATION_ID               = IMC.ORGANIZATION_ID  
  AND BOM.BILL_SEQUENCE_ID              = BC.BILL_SEQUENCE_ID
  AND BC.COMPONENT_SEQUENCE_ID          = DDES.COMPONENT_SEQUENCE_ID
  AND DDES.AUDIT_TRANSACTION_TYPE       = 'D';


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

-- Default Manufacturing BOM Deletion view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_MBOM_DV
AS SELECT
      (CASE
        WHEN BD.LAST_UPDATE_DATE >= BCD.LAST_UPDATE_DATE OR BCD.LAST_UPDATE_DATE IS NULL THEN 
          BD.LAST_UPDATE_DATE
        ELSE 
          BD.LAST_UPDATE_DATE
      END) AS                             LAST_UPDATE_DATE
    , 'D'                                 TRANS_TYPE
    , CASE
      WHEN BCD.DELETE_ENTITY_SEQUENCE_ID IS NULL
      THEN 'BILL'
      ELSE 'COMP'
      END AS                              TYPE_RECORD
    , BD.BILL_SEQUENCE_ID                 BOM_CONFIG_ID
    , 'N/A'                               WORK_ORDER
    , BD.ORGANIZATION_ID                  ORGANIZATION_ID
    , BD.INVENTORY_ITEM_ID                ASSEMBLY_ITEM_ID
    , BD.ALTERNATE_DESIGNATOR             ALTERNATE  
    , BD.ITEM_CONCAT_SEGMENTS             UL_PART_NUMBER
    , NULL                                UL_PART_DESC
    , NULL                                UL_PART_REV
    , BCD.COMPONENT_SEQUENCE_ID           COMPONENT_CONFIG_ID
    , BCD.COMPONENT_ITEM_ID               COMPONENT_ITEM_ID
    , BCD.COMPONENT_CONCAT_SEGMENTS       LL_PART_NUMBER
    , NULL                                LL_PART_DESC
    , NULL                                LL_PART_REV
    , BCD.ITEM_NUM                        LL_COMPONENT_FIND_NUMBER
    , NULL                                STEP_ORDER 
    , NULL                                LL_QUANTITY
    , NULL                                LL_COMMENTS    
    , NULL                                LL_COMPONENT_RELEASE_DATE
    , NULL                                LL_EFFECT_START_DATE  
    , NULL                                LL_EFFECT_END_DATE
    , NULL				        LL_REF_DESIGNATOR
    , NULL                                QTY_TYPE
    , NULL                                LL_SUPPLY_TYPE
FROM  APPS.BOM_DELETE_ENTITIES            BD
    , APPS.BOM_DELETE_SUB_ENTITIES        BCD
WHERE 1 = 1
  AND BD.DELETE_ENTITY_SEQUENCE_ID      = BCD.DELETE_ENTITY_SEQUENCE_ID(+)
  AND BD.DELETE_ENTITY_TYPE             = '2'
  AND (BD.DELETE_DATE                     IS NOT NULL OR BCD.DELETE_DATE IS NOT NULL)
  AND BC.COMPONENT_ITEM_ID              = BD.INVENTORY_ITEM_ID;


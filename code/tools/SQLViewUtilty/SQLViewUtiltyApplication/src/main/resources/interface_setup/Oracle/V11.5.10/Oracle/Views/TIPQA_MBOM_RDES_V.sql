-- TIPWEB Default Manufacturing BOM Reference Designator view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_MBOM_RDES_V
/* 
VIEW RETURNS ONLY BOM COMPONENTS WITH REFERENCE DESIGNATORS. 
ONE LINE PER REFERENCE DESIGNATOR
*/
AS 
SELECT 
      DES.LAST_UPDATE_DATE                LAST_UPDATE_DATE
    , 'A'                                 TRANS_TYPE
    , 'RDES'                              TYPE_RECORD
    , BOM.BILL_SEQUENCE_ID                BOM_CONFIG_ID
    , 'N/A'                               WORK_ORDER
    , BOM.ORGANIZATION_ID                 ORGANIZATION_ID
    , BOM.ASSEMBLY_ITEM_ID                ASSEMBLY_ITEM_ID
    , BOM.ALTERNATE_BOM_DESIGNATOR        ALTERNATE  
    , UPPER(IMA.SEGMENT1)                 UL_PART_NUMBER
    , IMA.DESCRIPTION                     UL_PART_DESC
    , AREV.REVISION_LABEL                 UL_PART_REV
    , BC.COMPONENT_SEQUENCE_ID            COMPONENT_CONFIG_ID
    , BC.COMPONENT_ITEM_ID                COMPONENT_ITEM_ID
    , UPPER(IMC.SEGMENT1)                 LL_PART_NUMBER
    , IMC.DESCRIPTION                     LL_PART_DESC
    , CREV.REVISION_LABEL                 LL_PART_REV
    , BC.ITEM_NUM                         LL_COMPONENT_FIND_NUMBER
    , NVL(BC.OPERATION_SEQ_NUM, 1)        STEP_ORDER
    , BC.COMPONENT_QUANTITY               LL_QUANTITY
    , BC.COMPONENT_REMARKS                LL_COMMENTS
    , BC.IMPLEMENTATION_DATE              LL_COMPONENT_RELEASE_DATE
    , BC.EFFECTIVITY_DATE                 LL_EFFECT_START_DATE  
    , BC.DISABLE_DATE                     LL_EFFECT_END_DATE
    , DES.COMPONENT_REFERENCE_DESIGNATOR  LL_REF_DESIGNATOR
    , CASE
        WHEN BC.SO_BASIS = 2 THEN 'L'       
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
    , APPS.BOM_REFERENCE_DESIGNATORS      DES     /* ENABLE ORACLE AUDIT TABLE */
    , APPS.MTL_ITEM_REVISIONS_B           AREV
    , APPS.MTL_ITEM_REVISIONS_B           CREV
WHERE 1 = 1
  AND BOM.ASSEMBLY_ITEM_ID              = IMA.INVENTORY_ITEM_ID  
  AND BOM.ORGANIZATION_ID               = IMA.ORGANIZATION_ID  
  AND BC.COMPONENT_ITEM_ID              = IMC.INVENTORY_ITEM_ID
  AND IMA.ORGANIZATION_ID               = IMC.ORGANIZATION_ID  
  AND BOM.BILL_SEQUENCE_ID              = BC.BILL_SEQUENCE_ID
  AND BC.COMPONENT_SEQUENCE_ID          = DES.COMPONENT_SEQUENCE_ID
  AND AREV.REVISION_ID                  = (SELECT MAX(AMREV.REVISION_ID)  /* GET CURRENT ASSEMBLY PN REVISION. */
                                           FROM APPS.MTL_ITEM_REVISIONS_B   AMREV
                                           WHERE AMREV.ORGANIZATION_ID      = IMA.ORGANIZATION_ID
                                            AND AMREV.INVENTORY_ITEM_ID     = IMA.INVENTORY_ITEM_ID
                                            AND AMREV.EFFECTIVITY_DATE      <= SYSDATE
                                            AND (AMREV.IMPLEMENTATION_DATE  IS NOT NULL
                                             OR AMREV.IMPLEMENTATION_DATE   <= SYSDATE))   
  AND CREV.REVISION_ID                  = (SELECT MAX(CMREV.REVISION_ID)  /* GET CURRENT COMPONENT PN REVISION. */
                                           FROM APPS.MTL_ITEM_REVISIONS_B   CMREV
                                           WHERE CMREV.ORGANIZATION_ID      = IMC.ORGANIZATION_ID
                                            AND CMREV.INVENTORY_ITEM_ID     = IMC.INVENTORY_ITEM_ID
                                            AND (CMREV.IMPLEMENTATION_DATE  IS NOT NULL
                                             OR CMREV.IMPLEMENTATION_DATE   <= SYSDATE));
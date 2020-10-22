-- Default Work Order BOM Reference Designator view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_WOBOM_RDES_V
AS
SELECT
      GREATEST(DES.LAST_UPDATE_DATE                
      , D.LAST_UPDATE_DATE)               LAST_UPDATE_DATE  
    , 'A'                                 TRANS_TYPE
    , 'RDES'                              TYPE_RECORD
    , D.ORGANIZATION_ID                   ORGANIZATION_ID
    , E.WIP_ENTITY_ID                     BOM_CONFIG_ID
    , E.WIP_ENTITY_NAME                   WORK_ORDER
    , UPPER(IMA.SEGMENT1)                 UL_PART_NUMBER    
    , IMA.DESCRIPTION                     UL_PART_DESC
    , D.BOM_REVISION                      UL_PART_REV  /* THIS IS EBS BOM REVISION FOR THE PRIMARY ASSEMBLY */
    , B.ITEM_NUM                          LL_COMPONENT_FIND_NUMBER
    , NVL(B.OPERATION_SEQ_NUM, 1)         STEP_ORDER
    , UPPER(IMC.SEGMENT1)                 LL_PART_NUMBER
    , CREV.REVISION_LABEL                 LL_PART_REV
    , WRL.QUANTITY_PER_ASSEMBLY           LL_QUANTITY 
    , D.START_QUANTITY                    ORDER_QTY   
    , NVL(WRL.COMPONENT_SEQUENCE_ID, 
       WRL.INVENTORY_ITEM_ID)             COMPONENT_CONFIG_ID    
    , B.EFFECTIVITY_DATE                  LL_EFFECT_START_DATE
    , B.IMPLEMENTATION_DATE               LL_COMPONENT_RELEASE_DATE
    , B.DISABLE_DATE                      LL_EFFECT_END_DATE
    , B.COMPONENT_REMARKS                 LL_COMMENTS
    , DES.COMPONENT_REFERENCE_DESIGNATOR  LL_REF_DESIGNATOR 
    , CASE
        WHEN B.BASIS_TYPE = 2 THEN 'L'
        ELSE 'I'
      END AS QTY_TYPE  
FROM
      APPS.WIP_DISCRETE_JOBS              D
    , APPS.WIP_ENTITIES                   E
    , APPS.MTL_SYSTEM_ITEMS_B             IMA
    , APPS.MTL_SYSTEM_ITEMS_B             IMC
    , APPS.WIP_REQUIREMENT_OPERATIONS     WRL
    , APPS.BOM_COMPONENTS_B               B
    , APPS.BOM_REFERENCE_DESIGNATORS      DES
    , APPS.MTL_ITEM_REVISIONS_B           CREV
WHERE 1 = 1 
  AND D.WIP_ENTITY_ID                   = E.WIP_ENTITY_ID
  AND D.ORGANIZATION_ID                 = E.ORGANIZATION_ID
  AND D.ORGANIZATION_ID                 = IMA.ORGANIZATION_ID
  AND D.ORGANIZATION_ID                 = IMC.ORGANIZATION_ID
  AND WRL.INVENTORY_ITEM_ID             = IMC.INVENTORY_ITEM_ID  
  AND D.PRIMARY_ITEM_ID                 = IMA.INVENTORY_ITEM_ID
  AND WRL.WIP_ENTITY_ID                 = E.WIP_ENTITY_ID
  AND WRL.COMPONENT_SEQUENCE_ID         = DES.COMPONENT_SEQUENCE_ID  
  AND WRL.COMPONENT_SEQUENCE_ID         = B.COMPONENT_SEQUENCE_ID
  AND WRL.INVENTORY_ITEM_ID             = B.COMPONENT_ITEM_ID
  AND NVL(DES.ACD_TYPE, 1) != 3
  AND D.DATE_RELEASED                   IS NOT NULL
  AND CREV.REVISION_ID                  = (SELECT MAX(CMREV.REVISION_ID)  /* GET CURRENT COMPONENT PN REVISION. */
                                           FROM APPS.MTL_ITEM_REVISIONS_B   CMREV
                                           WHERE CMREV.ORGANIZATION_ID      = WRL.ORGANIZATION_ID
                                            AND CMREV.INVENTORY_ITEM_ID     = WRL.INVENTORY_ITEM_ID
                                            AND (CMREV.IMPLEMENTATION_DATE  IS NOT NULL
                                             OR CMREV.IMPLEMENTATION_DATE   <= SYSDATE));
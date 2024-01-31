-- TIPWEB Default Material Lot Transactions view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_LOT_TRANSACTIONS_V
AS 
SELECT 
      LAST_UPDATE_DATE      LAST_UPDATE_DATE
    , ORGANIZATION_ID       ORGANIZATION_ID
    , ORGANIZATION_CODE     WAREHOUSE
    , ITEM_NAME             PART_NUMBER
    , PRIMARY_UOM_CODE      UNIT_OF_MEASURE    
    , INVENTORY_ITEM_ID
    , DESCRIPTION           PART_DESCRIPTION
    , REVISION              PART_REVISION
    , SUBINVENTORY_CODE     SUBINVENTORY_CODE
    , LOCATOR_ID            LOCATOR_ID
    , LOC_DESC              LOCATION_DESCRIPTION
    , SEGMENT1              "ROW"
    , SEGMENT2              RACK
    , SEGMENT3              BIN
    , SEGMENT19             PROJECT_ID
    , SEGMENT20             TASK_ID
    , (SELECT concatenated_segment_delimiter  FROM APPS.fnd_id_flex_structures WHERE id_flex_code = 'MTLL' AND ROWNUM = 1) DELIMITER
    , SEGMENT1 ||
      (SELECT concatenated_segment_delimiter  FROM APPS.fnd_id_flex_structures WHERE id_flex_code = 'MTLL' AND ROWNUM = 1)
      || SEGMENT2 ||
      (SELECT concatenated_segment_delimiter  FROM APPS.fnd_id_flex_structures WHERE id_flex_code = 'MTLL' AND ROWNUM = 1)
      || SEGMENT3 ||   
      (SELECT concatenated_segment_delimiter  FROM APPS.fnd_id_flex_structures WHERE id_flex_code = 'MTLL' AND ROWNUM = 1)
      || SEGMENT19 ||    
      (SELECT concatenated_segment_delimiter  FROM APPS.fnd_id_flex_structures WHERE id_flex_code = 'MTLL' AND ROWNUM = 1)
      || SEGMENT20          LOCATOR
    , NULL                  SERIAL_NUMBER      
    , LOT_NUMBER
	, EXPIRATION_DATE       EXPIRATION_DATE 
    , NULL                  CURRENT_STATUS
    , NULL                  CURRENT_STATUS_DESC    
    , PLANNING_GROUP        PLANNING_GROUP
    , TRANSACTION_QUANTITY  TRANSACTION_QUANTITY
FROM(
  SELECT
         OH.LAST_UPDATE_DATE
       , OH.INVENTORY_ITEM_ID
       , IM.SEGMENT1 ITEM_NAME
       , IM.PRIMARY_UOM_CODE
       , OH.ORGANIZATION_ID
       , OH.SUBINVENTORY_CODE
       , OH.LOT_NUMBER
       , OH.LPN_ID
       , OH.LOCATOR_ID
       , IP.ORGANIZATION_CODE
       , IM.DESCRIPTION
       , OH.REVISION
       , LOC.DESCRIPTION LOC_DESC
       , LOC.SEGMENT1
       , LOC.SEGMENT2
       , LOC.SEGMENT3
       , LOC.SEGMENT19
       , LOC.SEGMENT20
       , LOT.EXPIRATION_DATE
       , PG.PLANNING_GROUP
	   , OH.TRANSACTION_QUANTITY 
  FROM   APPS.MTL_ONHAND_QUANTITIES_DETAIL   OH
       , APPS.MTL_SYSTEM_ITEMS_B             IM
       , APPS.MTL_PARAMETERS                 IP
       , APPS.MTL_ITEM_LOCATIONS             LOC
       , APPS.MTL_LOT_NUMBERS                LOT
       , APPS.PJM_PROJECT_PARAMETERS         PG
   WHERE 1=1 
     AND OH.INVENTORY_ITEM_ID  = IM.INVENTORY_ITEM_ID
     AND OH.ORGANIZATION_ID    = IM.ORGANIZATION_ID
     AND IP.ORGANIZATION_ID    = IM.ORGANIZATION_ID 
     AND IP.ORGANIZATION_ID    = OH.ORGANIZATION_ID
     AND OH.LOT_NUMBER         = LOT.LOT_NUMBER(+)
     AND OH.INVENTORY_ITEM_ID  = LOT.INVENTORY_ITEM_ID(+)
     AND OH.ORGANIZATION_ID    = LOT.ORGANIZATION_ID(+)         
     AND OH.ORGANIZATION_ID    = LOC.ORGANIZATION_ID(+)
     AND OH.LOCATOR_ID         = LOC.INVENTORY_LOCATION_ID(+)
     AND OH.ORGANIZATION_ID    = PG.ORGANIZATION_ID(+)
     AND OH.PROJECT_ID         = PG.PROJECT_ID(+)         
GROUP BY OH.LAST_UPDATE_DATE
       , OH.INVENTORY_ITEM_ID
       , OH.ORGANIZATION_ID
       , OH.SUBINVENTORY_CODE
       , OH.LOT_NUMBER
       , IM.SEGMENT1
       , IM.PRIMARY_UOM_CODE
       , OH.LPN_ID
       , OH.LOCATOR_ID
       , IP.ORGANIZATION_CODE
       , IM.DESCRIPTION
       , OH.REVISION
       , LOC.DESCRIPTION
       , LOC.SEGMENT1
       , LOC.SEGMENT2
       , LOC.SEGMENT3
       , LOC.SEGMENT19
       , LOC.SEGMENT20
       , LOT.EXPIRATION_DATE
       , PG.PLANNING_GROUP
	   , OH.TRANSACTION_QUANTITY 
       );
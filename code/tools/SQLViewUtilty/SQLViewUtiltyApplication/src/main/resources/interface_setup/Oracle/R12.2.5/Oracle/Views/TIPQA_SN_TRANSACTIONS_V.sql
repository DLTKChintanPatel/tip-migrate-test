-- TIPWEB Default Material Serial Transactions view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_SN_TRANSACTIONS_V
AS
SELECT DISTINCT
  [TIPQA_VIEW_ORA_VERSION] 	 	TIPQA_VIEW_VERSION
, SN.LAST_UPDATE_DATE           LAST_UPDATE_DATE
, IP.ORGANIZATION_ID            ORGANIZATION_ID
, IP.ORGANIZATION_CODE          WAREHOUSE
, IM.SEGMENT1                   PART_NUMBER
, IM.PRIMARY_UOM_CODE           UNIT_OF_MEASURE
, IM.INVENTORY_ITEM_ID          INVENTORY_ITEM_ID
, IM.DESCRIPTION                PART_DESCRIPTION
, OH.REVISION                   PART_REVISION
, OH.SUBINVENTORY_CODE          SUBINVENTORY_CODE
, OH.LOCATOR_ID                 LOCATOR_ID
, LOC.DESCRIPTION               LOCATION_DESCRIPTION
, LOC.SEGMENT1                  "ROW"
, LOC.SEGMENT2                  RACK
, LOC.SEGMENT3                  BIN
, LOC.SEGMENT19                 PROJECT_ID
, LOC.SEGMENT20                 TASK_ID
, (SELECT concatenated_segment_delimiter  FROM APPS.fnd_id_flex_structures WHERE id_flex_code = 'MTLL' AND ROWNUM = 1) DELIMITER
, LOC.SEGMENT1 ||
  (SELECT concatenated_segment_delimiter  FROM APPS.fnd_id_flex_structures WHERE id_flex_code = 'MTLL' AND ROWNUM = 1)
  || LOC.SEGMENT2 ||
  (SELECT concatenated_segment_delimiter  FROM APPS.fnd_id_flex_structures WHERE id_flex_code = 'MTLL' AND ROWNUM = 1)
  || LOC.SEGMENT3 ||   
  (SELECT concatenated_segment_delimiter  FROM APPS.fnd_id_flex_structures WHERE id_flex_code = 'MTLL' AND ROWNUM = 1)
  || LOC.SEGMENT19 ||    
  (SELECT concatenated_segment_delimiter  FROM APPS.fnd_id_flex_structures WHERE id_flex_code = 'MTLL' AND ROWNUM = 1)
  || LOC.SEGMENT20              LOCATOR  
, SN.SERIAL_NUMBER
, SN.LOT_NUMBER
, NULL                          EXPIRATION_DATE
, SN.CURRENT_STATUS
, DECODE(SN.CURRENT_STATUS, 
    1, 'Defined but not used',
    3, 'Resides in stores',
    4, 'Issued out of stores',
    5, 'Resides in intransit',
    7, 'Resides in receiving', 
    8, 'Resides in WIP')        CURRENT_STATUS_DESC
, PG.PLANNING_GROUP             PLANNING_GROUP                           
, 1                             TRANSACTION_QUANTITY
FROM
  APPS.MTL_SERIAL_NUMBERS            SN
, APPS.MTL_SYSTEM_ITEMS_B            IM
, APPS.MTL_PARAMETERS                IP
, APPS.MTL_ONHAND_QUANTITIES_DETAIL  OH
, APPS.MTL_ITEM_LOCATIONS            LOC  
, APPS.PJM_PROJECT_PARAMETERS        PG
WHERE 1 = 1 
  AND SN.INVENTORY_ITEM_ID          = IM.INVENTORY_ITEM_ID
  AND SN.CURRENT_ORGANIZATION_ID    = IM.ORGANIZATION_ID
  AND IP.ORGANIZATION_ID            = IM.ORGANIZATION_ID 
  AND IP.ORGANIZATION_ID            = OH.ORGANIZATION_ID   
  AND OH.INVENTORY_ITEM_ID          = IM.INVENTORY_ITEM_ID
  AND OH.LOCATOR_ID                 = SN.CURRENT_LOCATOR_ID
  AND OH.SUBINVENTORY_CODE          = SN.CURRENT_SUBINVENTORY_CODE
  AND LOC.ORGANIZATION_ID           = PG.ORGANIZATION_ID(+)
  AND LOC.SEGMENT19                 = PG.PROJECT_ID(+)   
  AND OH.ORGANIZATION_ID            = LOC.ORGANIZATION_ID(+)
  AND OH.LOCATOR_ID                 = LOC.INVENTORY_LOCATION_ID(+);
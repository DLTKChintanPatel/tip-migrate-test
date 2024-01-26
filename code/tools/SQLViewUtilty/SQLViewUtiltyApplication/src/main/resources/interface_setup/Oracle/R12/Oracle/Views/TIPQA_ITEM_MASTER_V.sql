-- TIPWEB Default Item Master view --
CREATE OR REPLACE FORCE VIEW <TIPQAWEBVIEW>.TIPQA_ITEM_MASTER_V AS
SELECT
    [TIPQA_VIEW_ORA_VERSION] 							AS TIPQA_VIEW_VERSION,
    S.ORGANIZATION_ID                                   AS ORGANIZATION_ID
  , IP.ORGANIZATION_CODE                                AS WAREHOUSE
  , S.INVENTORY_ITEM_ID                                 AS INVENTORY_ITEM_ID
  , GREATEST(S.LAST_UPDATE_DATE, R.LAST_UPDATE_DATE)    AS LAST_UPDATE_DATE
  , UPPER(S.SEGMENT1)                                   AS PART_NUMBER
  , S.PLANNER_CODE                                      AS PART_PLANNER
  , CAST(NULL AS VARCHAR2(6))                           AS CLASS_CODE
  , R.REVISION                                          AS PART_REVISION
  , L.DESCRIPTION                                       AS PART_DESC
  , S.BUYER_ID                                          AS PART_BUYER
  , CAST(NULL AS VARCHAR2(16))                          AS PROD_GROUP
  , CAST(NULL AS VARCHAR2(20))                          AS COMM_REF_NUM
  , S.ITEM_TYPE                                         AS INV_CODE
  , CAST(NULL AS VARCHAR2(10))                          AS FACTORY_CODE
  , S.SHELF_LIFE_DAYS                                   AS SHELF_LIFE
  , S.SERIAL_NUMBER_CONTROL_CODE                        AS SERIAL_NUMBER_CONTROL_CODE
  , DECODE(S.SERIAL_NUMBER_CONTROL_CODE,'1','F','T')    AS TRACE_BY_SERIAL_NUMBER
  , DECODE(S.LOT_CONTROL_CODE,'1','F','T')              AS TRACE_BY_LOT_CODE
  , 'F'                                                 AS TRACE_BY_DATE_CODE
  , DECODE(S.SHELF_LIFE_CODE,'1','F','T')               AS TRACE_BY_SHELF_LIFE
  , 'F'                                                 AS TRACE_BY_RECEIVER_NUMBER
  , S.PRIMARY_UOM_CODE                                  AS UNIT_OF_MEASURE
  , CAST(NULL AS VARCHAR2(40))                          AS MODEL_NUMBER
  , DECODE(S.PLANNING_MAKE_BUY_CODE,'1','T','F')        AS ITEM_MAKE
  , DECODE(S.PLANNING_MAKE_BUY_CODE,'1','F','T')        AS ITEM_BUY
  , 'T'                                                 AS INSP_REQUIRED
  , 'F'                                                 AS RI_PLANNING_REQUIRED
  , DECODE(S.INVENTORY_ITEM_STATUS_CODE,
     'Inactive', 'D', 'A')                               AS TRANS_TYPE
FROM
  APPS.MTL_ITEM_REVISIONS_B                R
  , APPS.MTL_SYSTEM_ITEMS_B                S
  LEFT OUTER JOIN APPS.MTL_SYSTEM_ITEMS_TL L
  ON L.INVENTORY_ITEM_ID        = S.INVENTORY_ITEM_ID
    AND L.ORGANIZATION_ID       = S.ORGANIZATION_ID
  INNER JOIN APPS.MTL_PARAMETERS           IP
   ON IP.ORGANIZATION_ID        = S.ORGANIZATION_ID
WHERE R.ORGANIZATION_ID         = S.ORGANIZATION_ID
  AND R.INVENTORY_ITEM_ID       = S.INVENTORY_ITEM_ID
  AND R.REVISION_ID             = (SELECT MAX(REVISION_ID)
                                   FROM APPS.MTL_ITEM_REVISIONS_B R2
                                   WHERE R2.ORGANIZATION_ID   = S.ORGANIZATION_ID
                                     AND R2.INVENTORY_ITEM_ID = S.INVENTORY_ITEM_ID);
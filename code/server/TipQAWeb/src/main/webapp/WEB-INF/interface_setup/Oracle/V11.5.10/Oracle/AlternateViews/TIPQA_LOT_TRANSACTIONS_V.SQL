/* Formatted on 5/20/2020 3:30:30 PM (QP5 v5.115.810.9015) */
CREATE OR REPLACE FORCE VIEW TIPWEB.TIPQA_LOT_TRANSACTIONS_V
(
   LAST_UPDATE_DATE,
   ORGANIZATION_ID,
   WAREHOUSE,
   PART_NUMBER,
   UNIT_OF_MEASURE,
   INVENTORY_ITEM_ID,
   PART_DESCRIPTION,
   PART_REVISION,
   SUBINVENTORY_CODE,
   LOCATOR_ID,
   LOCATION_DESCRIPTION,
   "ROW",
   RACK,
   BIN,
   PROJECT_ID,
   TASK_ID,
   DELIMITER,
   LOCATOR,
   SERIAL_NUMBER,
   LOT_NUMBER,
   EXPIRATION_DATE,
   CURRENT_STATUS,
   CURRENT_STATUS_DESC,
   PLANNING_GROUP,
   TRANSACTION_QUANTITY,
   MT_TRANSACTION_QUANTITY
)
AS
     SELECT   GREATEST (LOT.LAST_UPDATE_DATE,
                        LOT.CREATION_DATE,
                        OH.LAST_UPDATE_DATE)
                 LAST_UPDATE_DATE,
              OH.ORGANIZATION_ID ORGANIZATION_ID,
              IP.ORGANIZATION_CODE WAREHOUSE,
              IM.SEGMENT1 PART_NUMBER,
              IM.PRIMARY_UOM_CODE UNIT_OF_MEASURE,
              OH.INVENTORY_ITEM_ID INVENTORY_ITEM_ID,
              IM.DESCRIPTION PART_DESCRIPTION,
              OH.REVISION PART_REVISION,
              OH.SUBINVENTORY_CODE SUBINVENTORY_CODE,
              OH.LOCATOR_ID LOCATOR_ID,
              LOC.DESCRIPTION LOCATION_DESCRIPTION,
              LOC.SEGMENT1 "ROW",
              LOC.SEGMENT2 RACK,
              LOC.SEGMENT3 BIN,
              LOC.SEGMENT19 PROJECT_ID,
              LOC.SEGMENT20 TASK_ID,
              (SELECT   concatenated_segment_delimiter
                 FROM   apps.fnd_id_flex_structures
                WHERE   id_flex_code = 'MTLL' AND ROWNUM = 1)
                 DELIMITER,
                 LOC.SEGMENT1
              || (SELECT   concatenated_segment_delimiter
                    FROM   apps.fnd_id_flex_structures
                   WHERE   id_flex_code = 'MTLL' AND ROWNUM = 1)
              || LOC.SEGMENT2
              || (SELECT   concatenated_segment_delimiter
                    FROM   apps.fnd_id_flex_structures
                   WHERE   id_flex_code = 'MTLL' AND ROWNUM = 1)
              || LOC.SEGMENT3
              || (SELECT   concatenated_segment_delimiter
                    FROM   apps.fnd_id_flex_structures
                   WHERE   id_flex_code = 'MTLL' AND ROWNUM = 1)
              || LOC.SEGMENT19
              || (SELECT   concatenated_segment_delimiter
                    FROM   apps.fnd_id_flex_structures
                   WHERE   id_flex_code = 'MTLL' AND ROWNUM = 1)
              || LOC.SEGMENT20
                 LOCATOR,
              NULL SERIAL_NUMBER,
              OH.LOT_NUMBER LOT_NUMBER,
              LOT.EXPIRATION_DATE EXPIRATION_DATE,
              NULL CURRENT_STATUS,
              NULL CURRENT_STATUS_DESC,
              PG.PLANNING_GROUP PLANNING_GROUP,
              OH.TRANSACTION_QUANTITY TRANSACTION_QUANTITY,
              MT.TRANSACTION_QUANTITY MT_TRANSACTION_QUANTITY
       FROM   INV.MTL_SYSTEM_ITEMS_B IM,
              INV.MTL_ONHAND_QUANTITIES_DETAIL OH,
              INV.MTL_LOT_NUMBERS LOT,
              PJM.PJM_PROJECT_PARAMETERS PG,
              INV.MTL_ITEM_LOCATIONS LOC,
              INV.MTL_PARAMETERS IP,
              INV.MTL_MATERIAL_TRANSACTIONS MT
      WHERE       1 = 1
              AND IM.INVENTORY_ITEM_ID = OH.INVENTORY_ITEM_ID
              AND IM.ORGANIZATION_ID = OH.ORGANIZATION_ID
              AND OH.LOT_NUMBER = LOT.LOT_NUMBER
              AND OH.INVENTORY_ITEM_ID = LOT.INVENTORY_ITEM_ID
              AND OH.ORGANIZATION_ID = LOT.ORGANIZATION_ID
              AND IP.ORGANIZATION_ID = IM.ORGANIZATION_ID
              AND IP.ORGANIZATION_ID = OH.ORGANIZATION_ID
              AND MT.TRANSACTION_ID = OH.UPDATE_TRANSACTION_ID
              AND OH.ORGANIZATION_ID = LOC.ORGANIZATION_ID(+)
              AND OH.LOCATOR_ID = LOC.INVENTORY_LOCATION_ID(+)
              AND OH.ORGANIZATION_ID = PG.ORGANIZATION_ID(+)
              AND OH.PROJECT_ID = PG.PROJECT_ID(+)
   ORDER BY   1 DESC;
